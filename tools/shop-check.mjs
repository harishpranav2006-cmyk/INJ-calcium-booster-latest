import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import sharp from "sharp";
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "4292"],
  { stdio: "inherit" },
);
let browser;
try {
  browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  await new Promise((resolve) => setTimeout(resolve, 1800));
  for (const width of [1440, 360]) {
    const p = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: width === 360 ? "reduce" : "no-preference",
    });
    p.setDefaultTimeout(9000);
    await p.addInitScript(() =>
      sessionStorage.setItem("inj:powder-intro", "1"),
    );
    await p.goto("http://127.0.0.1:4292/");
    await p.waitForTimeout(1200);
    const s = p.locator("#about-product");
    await s.evaluate((el) =>
      window.scrollTo({
        top: scrollY + el.getBoundingClientRect().top - 76,
        behavior: "instant",
      }),
    );
    await p.waitForTimeout(1600);
    await s
      .locator("img")
      .evaluateAll((imgs) => Promise.all(imgs.map((i) => i.decode())));
    await sharp(await s.screenshot())
      .resize(Math.min(780, width))
      .toFile(".next/preview" + width + ".png");
    const box = await s.locator(".lifestyle-stage").boundingBox();
    await p.mouse.move(box.x + 170, box.y + 120);
    await p.mouse.down();
    await p.mouse.move(box.x + 60, box.y + 125);
    await p.mouse.up();
    await s.getByText("Angle", { exact: true }).last().waitFor();
    await s
      .locator(".life-options [aria-pressed=true]")
      .filter({ hasText: "Angle" })
      .waitFor();
    for (const name of ["Side", "Back", "Front"]) {
      const b = s.getByRole("button", { name });
      await b.click();
      assert.equal(await b.getAttribute("aria-pressed"), "true");
    }
    await s.getByLabel("More packs").click();
    await s.getByText("Add to Cart").click();
    await p.getByLabel("Close cart", { exact: true }).click();
    await s.getByText("Buy Now").click();
    await p.getByText("Delivery details").waitFor();
    await p.getByText("Back to product").click();
    await s.getByText("View cart (2)").click();
    await p.getByText("Your Cart").waitFor();
    console.log(width, "passed");
    await p.close();
  }
} finally {
  await browser?.close();
  server.kill();
}
