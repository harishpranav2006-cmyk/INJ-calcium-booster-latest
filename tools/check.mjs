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
  assert.equal(await page.locator(".play,video[controls]").count(), 0);
  const hero = page.locator(".hero video");
  await page.waitForFunction(
    () => document.querySelector(".hero video").currentTime > 1.8,
  );
  await hero.evaluate((v) => v.pause());
  assert.ok(
    await hero.evaluate(
      (v) =>
        v.paused &&
        v.loop &&
        v.muted &&
        v.duration > 10 &&
        v.currentSrc.endsWith("breakfast.mp4"),
    ),
  );
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 820 });
    for (const [i, time] of [2, 6, 10].entries()) {
      await hero.evaluate(
        (v, t) =>
          new Promise((resolve) => {
            v.addEventListener("seeked", () => resolve(), { once: true });
            v.currentTime = t;
          }),
        time,
      );
      await page
        .locator(".hero")
        .screenshot({ path: ".tools/hero" + width + "-" + i + ".png" });
    }
  }
  await page.setViewportSize({ width: 1280, height: 720 });
  await hero.evaluate((v) => v.play());
  await page.waitForFunction(
    () => !document.querySelector(".hero video").paused,
  );
  await page.screenshot({ path: ".tools/desktop.png" });
  assert.equal((await page.locator(".view-list").innerText()).trim(), "");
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
  await page.getByText("Delivery across Tiruvannamalai.").waitFor();
  await page.locator("#product").screenshot({ path: ".tools/order.png" });
  assert.equal(
    await page
      .locator(".order-copy h2")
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
  await page.getByRole("button", { name: "Polur", exact: true }).click();
  await page.getByText(/Delivery available in Polur/).waitFor();
  await page.locator(".coverage").screenshot({ path: ".tools/coverage.png" });
  const recipe = page.locator("#preparation video");
  await recipe.scrollIntoViewIfNeeded();
  await page.waitForFunction(
    () => document.querySelector("#preparation video").currentTime > 0.3,
  );
  await recipe.evaluate((v) => (v.playbackRate = 3));
  await page.waitForFunction(
    () => document.querySelector("#preparation video").ended,
  );
  assert.equal(await recipe.evaluate((v) => v.duration), 16);
  await page.getByRole("button", { name: "Stir well" }).click();
  assert.ok(
    await recipe.evaluate((v) => v.currentTime >= 8 && v.currentTime < 13),
  );
  await recipe.evaluate((v) => {
    v.currentTime = 5;
    v.pause();
  });
  await page.waitForTimeout(300);
  await page.locator("#preparation").screenshot({ path: ".tools/recipe.png" });
  await page.getByText("Explore the INJ showroom concept").click();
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
