import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import config from "../../../public/data/site-config.json";
const fail = (message, status = 400) =>
  Response.json({ ok: false, message }, { status });
export function GET(req) {
  switch (req.nextUrl.pathname) {
    case "/api/config":
      return Response.json(config);
    case "/api/health":
      return Response.json({ ok: true, service: "inj-calcium-booster" });
    default:
      return fail("Endpoint not found", 404);
  }
}
function insert(sql, values) {
  const dir = process.env.INJ_DATA_DIR || "data";
  mkdirSync(dir, { recursive: true });
  const db = new DatabaseSync(dir + "/inj_exports.db");
  try {
    db.exec(`CREATE TABLE IF NOT EXISTS enquiries(id INTEGER PRIMARY KEY AUTOINCREMENT, first_name TEXT NOT NULL,last_name TEXT NOT NULL,email TEXT NOT NULL,phone TEXT NOT NULL,company_name TEXT,division TEXT NOT NULL,subject TEXT NOT NULL,message TEXT NOT NULL,created_at TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS checkout_intents(id INTEGER PRIMARY KEY AUTOINCREMENT,items_json TEXT NOT NULL,estimated_total_inr INTEGER NOT NULL,status TEXT NOT NULL,created_at TEXT NOT NULL)`);
    return String(
      db.prepare(sql).run(...values, new Date().toISOString()).lastInsertRowid,
    ).padStart(4, "0");
  } finally {
    db.close();
  }
}
export async function POST(req) {
  const path = req.nextUrl.pathname;
  if (path.startsWith("/api/auth/"))
    return fail("Authentication is disabled.", 501);
  const body = await req.json().catch(() => null);
  if (!body) return fail("Invalid JSON");
  if (path === "/api/orders") {
    const { qty, token } = body;
    const subtotal = qty * config.product.price;
    if (
      !Number.isSafeInteger(qty) ||
      qty < 1 ||
      !Number.isSafeInteger(subtotal) ||
      typeof token !== "string" ||
      !/^[a-f0-9-]{36}$/i.test(token)
    )
      return fail("Invalid order.");
    const fields = ["name", "phone", "address", "town", "pin"].map((k) =>
      typeof body[k] === "string" ? body[k].trim() : "",
    );
    if (
      fields.some((v, i) => !v || v.length > [100, 10, 250, 100, 6][i]) ||
      !/^[6-9][0-9]{9}$/.test(fields[1]) ||
      !/^[1-9][0-9]{5}$/.test(fields[4])
    )
      return fail("Check the delivery details and try again.");
    const dir = process.env.INJ_DATA_DIR || "data";
    mkdirSync(dir, { recursive: true });
    const db = new DatabaseSync(dir + "/inj_exports.db");
    try {
      db.exec(
        "CREATE TABLE IF NOT EXISTS orders(id INTEGER PRIMARY KEY, token TEXT NOT NULL UNIQUE, name TEXT NOT NULL,phone TEXT NOT NULL,address TEXT NOT NULL,town TEXT NOT NULL,pin TEXT NOT NULL,product TEXT NOT NULL,quantity INTEGER NOT NULL,subtotal INTEGER NOT NULL,status TEXT NOT NULL,created_at TEXT NOT NULL)",
      );
      db.prepare(
        "INSERT INTO orders(token,name,phone,address,town,pin,product,quantity,subtotal,status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(token) DO NOTHING",
      ).run(
        token,
        ...fields,
        config.product.id,
        qty,
        subtotal,
        "pending_review",
        new Date().toISOString(),
      );
      const order = db
        .prepare("SELECT id,subtotal FROM orders WHERE token=?")
        .get(token);
      return Response.json(
        {
          ok: true,
          reference: "INJ-ORD-" + String(order.id).padStart(5, "0"),
          subtotal: order.subtotal,
        },
        { status: 201 },
      );
    } finally {
      db.close();
    }
  }
  if (path === "/api/enquiries") {
    const fields = [
      "firstName",
      "lastName",
      "email",
      "phone",
      "companyName",
      "division",
      "subject",
      "message",
    ];
    const values = fields.map((k) =>
      typeof body[k] === "string" ? body[k].trim() : "",
    );
    const optional = ["companyName"];
    if (["Calcium Booster bulk order", "General enquiry"].includes(body.subject))
      optional.push("lastName");
    if (values.some((v, i) => !v && !optional.includes(fields[i])))
      return fail("Please complete all required fields.");
    const referenceId =
      "INJ-ENQ-" +
      insert(
        "INSERT INTO enquiries(first_name,last_name,email,phone,company_name,division,subject,message,created_at) VALUES(?,?,?,?,?,?,?,?,?)",
        values,
      );
    return Response.json(
      {
        ok: true,
        referenceId,
        savedLocally: true,
        emailServiceConfigured: false,
        message: "Enquiry saved locally. " + referenceId,
      },
      { status: 201 },
    );
  }
  if (path !== "/api/checkout/prepare") return fail("Endpoint not found", 404);
  const { items } = body;
  const unitPrice = config.product.price;
  if (
    !Array.isArray(items) ||
    items.length !== 1 ||
    items[0]?.id !== config.product.id ||
    !Number.isSafeInteger(items[0].qty) ||
    items[0].qty < 1 ||
    !Number.isSafeInteger(items[0].qty * unitPrice)
  )
    return fail("Invalid cart.");
  const estimatedTotal = items[0].qty * unitPrice;
  const checkoutIntentId =
    "INJ-CHK-" +
    insert(
      "INSERT INTO checkout_intents(items_json,estimated_total_inr,status,created_at) VALUES(?,?,?,?)",
      [JSON.stringify(items), estimatedTotal, "awaiting_gateway_integration"],
    );
  return Response.json(
    {
      ok: true,
      gatewayConfigured: false,
      checkoutIntentId,
      unitPrice,
      estimatedTotal,
      message:
        checkoutIntentId +
        " · ₹" +
        estimatedTotal +
        " · No payment was charged.",
    },
    { status: 201 },
  );
}
