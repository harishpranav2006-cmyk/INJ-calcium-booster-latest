import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import assert from "node:assert/strict";
const base = "http://127.0.0.1:4273";
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "4273"],
  {
    env: { ...process.env, INJ_DATA_DIR: ".next/check-data" },
    stdio: "inherit",
  },
);
let browser;
try {
  for (let i = 0; i < 40; i++) {
    if (
      await fetch(base + "/api/health")
        .then((r) => r.ok)
        .catch(() => false)
    )
      break;
    await new Promise((r) => setTimeout(r, 500));
  }
  browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  const page = await browser.newPage({ baseURL: base });
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on("pageerror", (e) => {
    errors.push(e.message);
    console.log(e.message);
  });
  page.on("response", (r) => {
    if (r.status() >= 400) console.log(r.status(), r.url());
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  await page.locator(".skip-intro").waitFor();
  await page.locator(".skip-intro").click();
  await page.locator(".skip-intro").waitFor({ state: "hidden" });
  await page.reload();
  await page.locator(".story.pinned").waitFor();
  assert.equal(await page.locator(".skip-intro").isVisible(), false);
  await page.locator(".fluid canvas").waitFor();

  await page.locator(".jar > img").evaluate((img) => img.decode());
  assert.equal(await page.locator(".bag,.purchase,.cover video").count(), 0);
  for (const width of [1440, 1920, 1024, 768, 430, 360, 320, 390]) {
    await page.setViewportSize({ width, height: 820 });
    await page.waitForTimeout(1500);
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    await page.screenshot({ path: ".tools/home" + width + ".png" });
    if (width === 390) {
      await page.getByRole("button", { name: /Menu/ }).click();
      await page.getByText("Why INJ", { exact: true }).click();
      await page.waitForURL("**/#why");
      await page.evaluate(() => window.scrollTo(0, 0));
    }
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.locator(".story.pinned").waitFor({ state: "detached" });
  assert.equal(await page.locator(".steps article:visible").count(), 3);
  await page.getByRole("button", { name: "Next slide" }).click();
  await page
    .locator('figure[aria-hidden="false"]')
    .getByText("Front label")
    .waitFor();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/divisions");
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 820 });
    await page.locator("#divisions").scrollIntoViewIfNeeded();
    await page.locator(".division-photo img").evaluateAll(async (list) => {
      if (list.length !== 4) throw Error("Missing photo");
      await Promise.all(list.map((el) => el.decode()));
    });
    await page.waitForTimeout(900);
    await page
      .locator("#divisions")
      .screenshot({ path: ".tools/divisions" + width + ".png" });
  }
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/product");
  assert.equal((await page.locator(".view-list").innerText()).trim(), "");
  await page.locator("#product").screenshot({ path: ".tools/order.png" });
  assert.equal(
    await page
      .locator(".order-copy h1")
      .evaluate((el) => getComputedStyle(el).opacity),
    "1",
  );
  for (const name of ["Back", "Side", "Angled", "Front"]) {
    await page.getByRole("button", { name, exact: true }).click();
    await page.locator(".studio img").evaluate((el) => el.decode());
    assert.ok(
      (await page.locator(".studio img").getAttribute("alt")).startsWith(name),
    );
  }
  await page.getByText("Rotate in 3D", { exact: false }).click();
  await page.locator(".studio canvas").waitFor();
  await page.waitForFunction(() => document.activeElement.tagName === "CANVAS");
  await page.keyboard.press("ArrowRight");
  await page.getByText("Close 3D").click();
  await page.goto("/contact");
  await page.getByRole("button", { name: "Polur", exact: true }).click();
  await page.getByText(/Delivery available in Polur/).waitFor();
  await page.locator(".coverage").screenshot({ path: ".tools/coverage.png" });
  await page.goto("/product");
  const recipe = page.locator("#preparation .chapters");
  await recipe.scrollIntoViewIfNeeded();
  const steps = recipe.locator("button");
  await steps.first().click();
  for (let i = 0; i < 4; i++) {
    await steps
      .nth(i)
      .locator(".recipe-progress")
      .waitFor({ state: "visible" });
  }
  await page.getByRole("button", { name: "Stir well" }).click();
  assert.equal(await steps.nth(2).getAttribute("aria-pressed"), "true");
  await page.locator("#preparation").screenshot({ path: ".tools/recipe.png" });

  await page.getByText("Add to Cart", { exact: true }).click();
  await page.getByLabel("Increase quantity").click();
  await page.getByText("Continue to checkout").click();
  const drawer = page.locator(".checkout");
  for (const [key, value] of Object.entries({
    name: "Local Test",
    phone: "9000000000",
    address: "12 Test Road",
    town: "Polur",
    pin: "606803",
  }))
    await drawer.locator("input[name=" + key + "]").fill(value);
  await drawer.getByText("Review order").click();
  await drawer.getByText("₹998").waitFor();
  await drawer.getByText("Place order").click();
  await drawer.getByText(/INJ-ORD-/).waitFor();
  assert.equal(
    await page.evaluate(() => localStorage.getItem("inj-calcium-booster-cart")),
    "[]",
  );
  await page.keyboard.press("Escape");
  console.log("Checkout OK");
  await page.goto("/gallery");
  for (const mode of ["360° tour", "3D model"]) {
    await page.getByText(mode, { exact: true }).click();
    await page.locator("#gallery canvas").first().waitFor();
    await page.waitForTimeout(1200);
    console.log(
      mode,
      await page.locator("#gallery canvas").first().boundingBox(),
    );
  }
  await page.setViewportSize({ width: 390, height: 840 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  await page.screenshot({ path: ".tools/mobile.png" });
  await page.getByLabel("Toggle navigation menu").click();
  await page.locator(".mobile-drawer.is-open").waitFor();
  for (const width of [390, 320, 768]) {
    await page.setViewportSize({ width, height: 840 });
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    assert.ok(
      await page.evaluate(
        () =>
          document.querySelector(".mobile-toggle").getBoundingClientRect()
            .right <= innerWidth,
      ),
    );
  }
  for (const path of [
    "/about",
    "/customers",
    "/nutrition",
    "/faq",
    "/customer-login",
    "/admin-login",
    "/api/config",
    "/gallery",
    "/divisions/apparels",
  ]) {
    const r = await page.request.get(path);
    assert.equal(r.status(), 200, path);
  }
  const r = await page.request.post("/api/enquiries", {
    data: {
      firstName: "A",
      lastName: "B",
      phone: "0",
      email: "test@example.org",
      division: "Test",
      subject: "Test",
      message: "Test",
    },
  });
  assert.equal(r.status(), 201);
  assert.deepEqual(errors, []);
  console.log("Checks passed");
} finally {
  await browser?.close();
  server.kill();
}
