import { chromium } from "playwright-core";
import { readFileSync, writeFileSync } from "node:fs";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage();
  const routes = {
    "/three.js": "node_modules/three/build/three.module.js",
    "/three.core.js": "node_modules/three/build/three.core.js",
    "/logo.webp": "public/assets/logo.webp",
  };
  await p.route("http://studio.local/**", (r) => {
    const path = new URL(r.request().url()).pathname;
    if (routes[path]) return r.fulfill({ path: routes[path] });
    if (path === "/pack.js")
      return r.fulfill({
        contentType: "text/javascript",
        body: readFileSync("app/pack.js", "utf8").replace(
          /['"]three['"]/,
          '"/three.js"',
        ),
      });
    return r.fulfill({ contentType: "text/html", body: "<canvas></canvas>" });
  });
  await p.goto("http://studio.local/");
  await p.evaluate(async () => {
    window.studio = await (
      await import("/pack.js")
    ).pack(document.querySelector("canvas"), "/logo.webp");
  });

  for (const [name, angle, tilt] of [
    ["product", 0, 0],
    ["back", Math.PI, 0],
    ["side", Math.PI / 2, 0],
    ["angle", -0.61, 0.34],
  ]) {
    const image = await p.evaluate(
      ([angle, tilt]) => {
        window.studio.draw(0, angle, tilt);
        return document.querySelector("canvas").toDataURL().split(",")[1];
      },
      [angle, tilt],
    );
    writeFileSync(
      "public/assets/" + name + ".png",
      Buffer.from(image, "base64"),
    );
  }
} finally {
  await browser.close();
}
