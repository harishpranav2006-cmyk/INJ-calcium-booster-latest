import { execFileSync } from "node:child_process";
import ffmpeg from "@ffmpeg-installer/ffmpeg";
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
    "/inj-jar.jpg": "public/assets/inj-jar.jpg",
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
    ).pack(document.querySelector("canvas"), "/inj-jar.jpg");
  });

  // Match the transparent framing of the WebGL views for the opening animation.
  const front = await p.evaluate(async () => {
    const photo = new Image();
    photo.src = "/inj-jar.jpg";
    await photo.decode();
    const frame = document.createElement("canvas");
    frame.width = 960;
    frame.height = 880;
    const ctx = frame.getContext("2d");
    ctx.translate(480, 440);
    ctx.scale(0.56, 0.56);
    ctx.translate(-560, -690);
    ctx.clip(
      new Path2D(
        "M207 142 C207 72 911 72 911 142 L911 378 Q911 390 895 396 Q914 411 914 450 L909 1135 C905 1350 212 1350 210 1135 L206 446 Q206 413 226 396 Q207 387 207 378 Z",
      ),
    );
    ctx.drawImage(photo, 0, 0);
    return frame.toDataURL().split(",")[1];
  });
  writeFileSync("public/assets/product.png", Buffer.from(front, "base64"));

  for (const [name, angle, tilt] of [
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

// Keep the bulk-order film and its poster in sync with the front photo.
const video = "public/assets/videos/bulk.mp4";
const render = (...args) =>
  execFileSync(ffmpeg.path, ["-y", "-loglevel", "error", ...args]);
render(
  "-i",
  "tools/pexels-7121318.mp4",
  "-i",
  "public/assets/product.png",
  "-filter_complex",
  "[0:v]crop=720:720:128:0,eq=brightness=0.035:contrast=1.05[base];" +
    "[1:v]scale=610:-2,format=rgba,split[jar][mask];" +
    "[mask]colorchannelmixer=rr=0:gg=0:bb=0:aa=0.65,scale=675:85,gblur=sigma=14[shadow];" +
    "[base][shadow]overlay=197:598[tmp];[tmp][jar]overlay=220:144,format=yuv420p",
  "-an",
  "-crf",
  "17",
  "-movflags",
  "+faststart",
  video,
);
render(
  "-ss",
  "2",
  "-i",
  video,
  "-frames:v",
  "1",
  "-q:v",
  "2",
  "public/assets/bulk.jpg",
);
