import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import assert from "node:assert/strict";
const baseURL = "http://127.0.0.1:4291";
import { mkdirSync, writeFileSync, copyFileSync } from "node:fs";
const fixture = ".tools/analytics-test";
mkdirSync(fixture + "/app", { recursive: true });
copyFileSync("app/campaign/Analytics.tsx", fixture + "/app/Analytics.tsx");
copyFileSync("tsconfig.json", fixture + "/tsconfig.json");
copyFileSync("package.json", fixture + "/package.json");
writeFileSync(
  fixture + "/app/layout.jsx",
  "export default function Layout({children}){return <html><body>{children}</body></html>}",
);
writeFileSync(
  fixture + "/app/page.jsx",
  `"use client";
import Analytics from "./Analytics";
export default function Page(){return <><Analytics/><div className="baseline"><a className="pill" href="#why">Explore Product</a></div><div id="why">Why</div><button onClick={e=>e.target.dispatchEvent(new Event("inj:slide",{bubbles:true}))}>Next slide</button></>}`,
);
const server = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "dev",
    fixture,
    "--webpack",
    "-H",
    "127.0.0.1",
    "-p",
    "4291",
  ],
  {
    env: {
      ...process.env,
      NEXT_PUBLIC_GA4_ID: "G-TEST",
      NEXT_PUBLIC_META_PIXEL_ID: "123456",
    },
    stdio: "inherit",
  },
);
let browser;
try {
  for (let i = 0; i < 60; i++) {
    if (server.exitCode !== null) throw Error("Fixture failed to start");
    if (
      await fetch(baseURL)
        .then((r) => r.ok)
        .catch(() => false)
    )
      break;
    await new Promise((r) => setTimeout(r, 500));
  }
  browser = await chromium.launch({ channel: "chrome" });
  const p = await browser.newPage({ baseURL, reducedMotion: "reduce" });
  const remote = [];
  await p.route("**/*", (route) => {
    const url = route.request().url();
    if (url.startsWith(baseURL)) return route.continue();
    remote.push(url);
    return route.fulfill({
      contentType: "application/javascript",
      body: "/* test stub */",
    });
  });
  await p.goto("/");
  await p.getByRole("button", { name: "Allow", exact: true }).waitFor();
  assert.equal(remote.length, 0);
  await p.getByRole("button", { name: "Decline" }).click();
  await p.reload();
  await p.locator(".baseline .pill").click();
  assert.equal(remote.length, 0);
  await p.evaluate(() => localStorage.removeItem("inj:analytics"));
  await p.goto("/");
  await p.getByRole("button", { name: "Allow", exact: true }).click();
  await p.waitForFunction(() => window.fbq?.queue.length > 2);
  await p.locator(".baseline .pill").click();
  await p.getByRole("button", { name: "Next slide" }).click();
  await p.evaluate(() => document.dispatchEvent(new Event("inj:lead")));
  const [ga, meta] = await p.evaluate(() => [
    window.dataLayer.filter((a) => a[0] === "event").map((a) => a[1]),
    window.fbq.queue.slice(1).map((a) => a[1]),
  ]);
  console.log({ ga, meta });
  for (const name of [
    "page_view",
    "view_item",
    "explore_product",
    "gallery_interaction",
    "generate_lead",
  ])
    assert.equal(ga.filter((n) => n === name).length, 1);
  assert.equal(new Set(meta).size, meta.length);
  assert.equal(ga.length, meta.length);
  assert.equal(remote.length, 2);
  await p.getByRole("button", { name: "Disable analytics" }).click();
  await p.waitForLoadState("networkidle");
  assert.equal(remote.length, 2);
} finally {
  await browser?.close();
  server.kill();
}
