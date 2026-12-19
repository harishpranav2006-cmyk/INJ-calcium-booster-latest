"""
INJ CALCIUM BOOSTER / INJ EXPORTS — Web Server & API Architecture
Serves clean multi-page routes (including dedicated division routes) and
structured backend endpoints ready for database, email, auth, and payment integration.
"""
from __future__ import annotations

import json
import mimetypes
import os
import re
import sqlite3
from datetime import datetime, timezone
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

BASE_DIR = Path(__file__).resolve().parent
PUBLIC_DIR = BASE_DIR / "public"
DATA_DIR = BASE_DIR / "data"
DB_PATH = DATA_DIR / "inj_exports.db"

ROUTE_MAP = {
    "/": PUBLIC_DIR / "index.html",
    "/index.html": PUBLIC_DIR / "index.html",
    "/divisions": PUBLIC_DIR / "index.html",
    "/our-divisions": PUBLIC_DIR / "index.html",
    "/divisions/calcium-booster": PUBLIC_DIR / "index.html",
    "/divisions/apparels": PUBLIC_DIR / "index.html",
    "/divisions/education": PUBLIC_DIR / "index.html",
    "/divisions/leadership": PUBLIC_DIR / "index.html",
    "/about": PUBLIC_DIR / "index.html",
    "/gallery": PUBLIC_DIR / "index.html",
    "/contact": PUBLIC_DIR / "index.html",
    "/customer-login": PUBLIC_DIR / "customer-login.html",
    "/admin-login": PUBLIC_DIR / "admin-login.html",
    "/cart": PUBLIC_DIR / "index.html",
}


def init_db() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS enquiries (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                first_name TEXT NOT NULL,
                last_name TEXT NOT NULL,
                email TEXT NOT NULL,
                phone TEXT NOT NULL,
                company_name TEXT,
                division TEXT NOT NULL,
                subject TEXT NOT NULL,
                message TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS checkout_intents (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                items_json TEXT NOT NULL,
                estimated_total_inr INTEGER NOT NULL,
                status TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        conn.commit()


def load_product_price() -> int:
    cfg_path = PUBLIC_DIR / "data" / "site-config.json"
    with cfg_path.open("r", encoding="utf-8") as fh:
        cfg = json.load(fh)
    return int(cfg["product"]["price"])


class InjRequestHandler(BaseHTTPRequestHandler):
    server_version = "INJExportsWeb/1.1"

    def log_message(self, format: str, *args) -> None:  # noqa: A002
        print(f"[{self.log_date_time_string()}] {format % args}")

    def send_json(self, status: int, payload: dict) -> None:
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def read_json_body(self) -> dict:
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0 or length > 1_000_000:
            return {}
        raw = self.rfile.read(length)
        return json.loads(raw.decode("utf-8"))

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        path = parsed.path.rstrip("/") or "/"

        if path == "/api/config":
            cfg_path = PUBLIC_DIR / "data" / "site-config.json"
            data = json.loads(cfg_path.read_text(encoding="utf-8"))
            self.send_json(HTTPStatus.OK, data)
            return

        if path == "/api/health":
            self.send_json(HTTPStatus.OK, {"ok": True, "service": "inj-calcium-booster"})
            return

        if path in ROUTE_MAP:
            target = ROUTE_MAP[path]
            if target.is_file():
                self.serve_file(target)
                return

        clean_rel = path.lstrip("/")
        candidate = (PUBLIC_DIR / clean_rel).resolve()
        if str(candidate).startswith(str(PUBLIC_DIR.resolve())) and candidate.is_file():
            self.serve_file(candidate)
            return

        self.send_error(HTTPStatus.NOT_FOUND, "Page not found")

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        path = parsed.path.rstrip("/") or "/"

        try:
            body = self.read_json_body()
        except json.JSONDecodeError:
            self.send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "message": "Invalid JSON request body."})
            return

        if path == "/api/enquiries":
            self.handle_enquiry(body)
            return

        if path == "/api/checkout/prepare":
            self.handle_checkout_prepare(body)
            return

        if path in ("/api/auth/customer/login", "/api/auth/customer/register", "/api/auth/admin/login"):
            role = "admin" if "admin" in path else "customer"
            self.send_json(
                HTTPStatus.NOT_IMPLEMENTED,
                {
                    "ok": False,
                    "frontendReady": True,
                    "authConfigured": False,
                    "role": role,
                    "message": (
                        f"Frontend-ready {role} authentication interface. "
                        "Connect an identity/database provider (e.g., JWT/session store) before enabling live sign-in."
                    ),
                },
            )
            return

        self.send_json(HTTPStatus.NOT_FOUND, {"ok": False, "message": "Endpoint not found."})

    def handle_enquiry(self, body: dict) -> None:
        required = ["firstName", "lastName", "email", "phone", "division", "subject", "message"]
        missing = [k for k in required if not str(body.get(k, "")).strip()]
        if missing:
            self.send_json(
                HTTPStatus.BAD_REQUEST,
                {"ok": False, "message": f"Please complete all required fields: {', '.join(missing)}"},
            )
            return

        now = datetime.now(timezone.utc).isoformat()
        with sqlite3.connect(DB_PATH) as conn:
            cur = conn.execute(
                """
                INSERT INTO enquiries
                (first_name, last_name, email, phone, company_name, division, subject, message, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    str(body["firstName"]).strip(),
                    str(body["lastName"]).strip(),
                    str(body["email"]).strip(),
                    str(body["phone"]).strip(),
                    str(body.get("companyName", "")).strip(),
                    str(body["division"]).strip(),
                    str(body["subject"]).strip(),
                    str(body["message"]).strip(),
                    now,
                ),
            )
            enquiry_id = cur.lastrowid
            conn.commit()

        self.send_json(
            HTTPStatus.CREATED,
            {
                "ok": True,
                "savedLocally": True,
                "emailServiceConfigured": False,
                "referenceId": f"INJ-ENQ-{enquiry_id:04d}",
                "message": (
                    f"Enquiry recorded locally (Ref: INJ-ENQ-{enquiry_id:04d}). "
                    "Note: No external email dispatch service is configured yet; "
                    "connect SMTP/API mail delivery to forward enquiries automatically."
                ),
            },
        )

    def handle_checkout_prepare(self, body: dict) -> None:
        items = body.get("items") or []
        if not isinstance(items, list) or not items:
            self.send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "message": "Cart is empty."})
            return

        unit_price = load_product_price()
        total_qty = sum(max(0, int(item.get("qty", 0))) for item in items if isinstance(item, dict))
        if total_qty <= 0:
            self.send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "message": "Invalid item quantity."})
            return

        estimated_total = total_qty * unit_price
        now = datetime.now(timezone.utc).isoformat()
        with sqlite3.connect(DB_PATH) as conn:
            cur = conn.execute(
                """
                INSERT INTO checkout_intents (items_json, estimated_total_inr, status, created_at)
                VALUES (?, ?, ?, ?)
                """,
                (json.dumps(items), estimated_total, "awaiting_gateway_integration", now),
            )
            intent_id = cur.lastrowid
            conn.commit()

        self.send_json(
            HTTPStatus.OK,
            {
                "ok": True,
                "gatewayConfigured": False,
                "checkoutIntentId": f"INJ-CHK-{intent_id:04d}",
                "unitPrice": unit_price,
                "totalQuantity": total_qty,
                "estimatedTotal": estimated_total,
                "message": (
                    "Order summary prepared for payment gateway integration. "
                    "No payment was charged because a live payment gateway is not yet connected."
                ),
            },
        )

    def serve_file(self, file_path: Path) -> None:
        ctype, _ = mimetypes.guess_type(str(file_path))
        if file_path.suffix.lower() == ".mp4":
            ctype = "video/mp4"
        elif not ctype:
            ctype = "application/octet-stream"

        data = file_path.read_bytes()
        total_len = len(data)
        range_header = self.headers.get("Range")

        if range_header and ctype.startswith("video/"):
            match = re.match(r"bytes=(\d+)-(\d*)", range_header)
            if match:
                start = int(match.group(1))
                end = int(match.group(2)) if match.group(2) else total_len - 1
                end = min(end, total_len - 1)
                if start <= end < total_len:
                    chunk = data[start : end + 1]
                    self.send_response(HTTPStatus.PARTIAL_CONTENT)
                    self.send_header("Content-Type", ctype)
                    self.send_header("Accept-Ranges", "bytes")
                    self.send_header("Content-Range", f"bytes {start}-{end}/{total_len}")
                    self.send_header("Content-Length", str(len(chunk)))
                    self.end_headers()
                    self.wfile.write(chunk)
                    return

        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", f"{ctype}; charset=utf-8" if ctype.startswith("text/") else ctype)
        if ctype.startswith("video/"):
            self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Length", str(total_len))
        self.end_headers()
        self.wfile.write(data)


def run() -> None:
    init_db()
    port = int(os.environ.get("PORT", "4173"))
    server = ThreadingHTTPServer(("127.0.0.1", port), InjRequestHandler)
    print(f"INJ CALCIUM BOOSTER server running at http://127.0.0.1:{port}")
    server.serve_forever()


if __name__ == "__main__":
    run()
