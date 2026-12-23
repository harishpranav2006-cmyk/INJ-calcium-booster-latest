import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import assert from "node:assert/strict";
const baseURL = "http://127.0.0.1:4290";
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "4290"],
  { stdio: "inherit" },
);
let browser;
try {
  browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  const errors = [];
  for (const width of [390, 1440, 1024]) {
    const p = await browser.newPage({
      baseURL,
      viewport: { width, height: width === 390 ? 844 : 860 },
    });
    p.setDefaultTimeout(18000);
    p.on("console", (m) => {
      if (m.type() === "error") {
        console.log(m.text());
        errors.push(m.text());
      }
    });
    p.on("pageerror", (e) => {
      console.log(e.message);
      errors.push(e.message);
    });
    await p.addInitScript((disable) => {
      if (disable)
        Object.defineProperty(window, "WebGL2RenderingContext", {
          value: undefined,
        });
      const lidObserver = new MutationObserver(() => {
        const jar = document.querySelector(".separated .jar");
        if (!jar) return;
        const rect = jar.getBoundingClientRect();
        window.openCentre = (rect.x + rect.width / 2) / innerWidth;
        lidObserver.disconnect();
      });
      lidObserver.observe(document, {
        attributes: true,
        attributeFilter: ["class"],
        subtree: true,
      });
      window.stats = { lcp: 0, cls: 0, worstInteraction: 0 };
      for (const type of [
        "largest-contentful-paint",
        "layout-shift",
        "event",
      ]) {
        new PerformanceObserver((list) =>
          list.getEntries().forEach((e) => {
            if (e.entryType === "largest-contentful-paint")
              window.stats.lcp = Math.round(e.startTime);
            if (e.entryType === "layout-shift" && !e.hadRecentInput)
              window.stats.cls += e.value;
            if (e.entryType === "event" && e.interactionId)
              window.stats.worstInteraction = Math.max(
                window.stats.worstInteraction,
                e.duration,
              );
          }),
        ).observe({ type, buffered: true, durationThreshold: 16 });
      }
    }, width === 1024);
    await p.goto("/", { waitUntil: "domcontentloaded" });
    await p.locator(".skip-intro").waitFor();
    await p.locator(".shard").first().waitFor({ state: "visible" });
    await p.locator(".skip-intro").waitFor({ state: "hidden" });
    assert.equal(await p.locator(".shard:visible").count(), 0);
    assert.equal(await p.locator(".hero-word i:visible").count(), 14);
    if (width !== 1024) {
      await p.locator(".rotating").waitFor();
      const snapshot = () =>
        p
          .locator(".turntable")
          .evaluate((canvas) =>
            canvas.toDataURL("image/jpeg", 0.4).slice(-30000),
          );
      const first = await snapshot();
      await p.waitForTimeout(600);
      assert.ok(first !== (await snapshot()), "Product should rotate");
    } else assert.equal(await p.locator(".rotating").count(), 0);
    const box = await p.locator(".hero-pack").boundingBox();
    assert.ok(Math.abs(box.x + box.width / 2 - width / 2) < 2);

    await p.waitForTimeout(850);
    const centre = await p.evaluate(() => window.openCentre);
    assert.ok(
      Math.abs(centre - 0.5) < 0.07,
      "Jar should open at centre, measured " + centre,
    );
    assert.equal(await p.locator(".jar-lid").isVisible(), false);
    assert.equal(
      await p.locator(".fluid canvas").count(),
      width === 1440 ? 1 : 0,
    );
    await p.screenshot({ path: ".tools/scene" + width + ".png" });
    if (width !== 1024) {
      await p.locator("[data-reset]").click();
      await p.waitForTimeout(280);
      const shot = () =>
        p
          .locator(".turntable")
          .evaluate((c) => c.toDataURL("image/jpeg", 0.35).slice(-26000));
      const front = await shot();
      const x = box.x + box.width / 2,
        y = box.y + box.height / 2;
      await p.mouse.move(x, y);
      await p.mouse.down();
      await p.mouse.move(x + 75, y, { steps: 6 });
      await p.mouse.up();
      await p.waitForTimeout(220);
      assert.ok(front !== (await shot()), "Dragging should rotate jar");
      await p.locator("[data-reset]").click();
      await p.waitForTimeout(270);
      assert.ok(front === (await shot()), "Reset should restore front label");
      await p.getByRole("button", { name: "Play", exact: true }).click();
    }
    await p.getByText("Explore Product", { exact: false }).first().click();
    await p.waitForFunction(
      () =>
        Math.abs(
          document.querySelector("#about-product").getBoundingClientRect().top,
        ) < 120,
    );
    await p.waitForTimeout(900);
    console.log(
      width,
      await p.evaluate(() => ({
        ...window.stats,
        transferredKB: Math.round(
          performance
            .getEntriesByType("resource")
            .reduce((sum, e) => sum + e.transferSize, 0) / 1024,
        ),
      })),
    );
    if (width === 1440) {
      await p.waitForFunction(
        () => !document.documentElement.classList.contains("lenis-scrolling"),
      );
      await p.evaluate(() =>
        window.scrollTo(
          0,
          document.querySelector(".story").parentElement.getBoundingClientRect()
            .top +
            scrollY +
            innerHeight * 0.95,
        ),
      );
      await p.waitForSelector(".chapter-pack.rendered");
      await p.locator(".steps article").nth(1).waitFor({ state: "visible" });
      await p.waitForTimeout(1100);
      await p.screenshot({ path: ".tools/chapter.png" });
      await p.evaluate(() =>
        window.scrollTo(
          0,
          document
            .querySelector(".showcase")
            .parentElement.getBoundingClientRect().top +
            scrollY +
            innerHeight * 0.8,
        ),
      );
      await p
        .locator('figure[aria-hidden="false"]')
        .getByText("Preparation instructions")
        .waitFor();
      await p.waitForTimeout(1050);
      await p.screenshot({ path: ".tools/closeup.png" });
    }
    if (width === 390) {
      const urls = await p
        .locator("a")
        .evaluateAll((links) => links.map((a) => a.getAttribute("href")));
      for (const url of new Set([...urls, "/sitemap.xml", "/robots.txt"])) {
        if (url.startsWith("#"))
          assert.equal(await p.locator(url).count(), 1, url);
        else if (url.startsWith("/"))
          assert.equal((await p.request.get(url)).status(), 200, url);
      }
      await p.evaluate(async () => {
        await Promise.all(
          Array.from(document.images, (img) => {
            img.loading = "eager";
            return img.decode();
          }),
        );
      });
    }
    await p.close();
  }
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  server.kill();
}
