import { chromium } from "playwright-core";
import { readFileSync, writeFileSync } from "node:fs";
import { spawn } from "node:child_process";
import { once } from "node:events";
import ff from "@ffmpeg-installer/ffmpeg";

async function prepare(src) {
  const pack = new Image();
  pack.src = src;
  await pack.decode();
  const canvas = document.createElement("canvas");
  canvas.width = 1280;
  canvas.height = 720;
  const c = canvas.getContext("2d");
  const { PI, sin, cos } = Math;
  const oval = (x, y, w, h, color) => {
    c.beginPath();
    c.ellipse(x, y, w, h, 0, 0, 2 * PI);
    c.fillStyle = color;
    c.fill();
  };
  function gradient(x, y, a, b, ...colors) {
    const g = c.createLinearGradient(x, y, a, b);
    colors.forEach((color, i) =>
      g.addColorStop(i / (colors.length - 1), color),
    );
    return g;
  }
  function shape(d, color, stroke, width = 1) {
    const path = new Path2D(d);
    if (color) {
      c.fillStyle = color;
      c.fill(path);
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke(path);
    }
  }
  const metal = gradient(
    -13,
    0,
    13,
    0,
    "#527976",
    "#fffeef",
    "#7b9d97",
    "#d4efed",
  );
  const white = "#fffdf1";
  const smooth = (x) => {
    x = Math.min(1, Math.max(0, x));
    return x * x * (3 - 2 * x);
  };
  const noise = (n) => {
    let x = sin(n * 87.53) * 4524;
    return x - Math.floor(x);
  };
  // A stationary set keeps the counter and shadows aligned through the camera move.
  c.fillStyle = gradient(
    0,
    50,
    1250,
    480,
    "#042b26",
    "#105a4a",
    "#699d83",
    "#c9e4c6",
  );
  c.fillRect(0, 0, 1280, 720);
  c.filter = "blur(20px)";
  for (let i = 0; i < 43; i++)
    oval(
      680 + noise(i) * 620,
      noise(i + 80) * 516,
      20 + noise(i + 11) * 70,
      42,
      "#fffed32b",
    );
  for (let i = 0; i < 12; i++) {
    c.save();
    c.translate(1240 + noise(i) * 120, i * 39);
    c.rotate(0.5 * sin(i));
    oval(0, 0, 135, 32, "#0c54357a");
    c.restore();
  }
  c.filter = "none";
  c.fillStyle = gradient(0, 495, 0, 720, "#a5c3ad", "#dae9dc", "#90b3a5");
  c.fillRect(0, 498, 1280, 222);
  for (let i = 0; i < 15000; i++)
    oval(
      noise(i) * 1280,
      498 + noise(i + 32) * 222,
      noise(i + 88) * 2,
      0.7,
      "#10383c16",
    );
  for (let i = 0; i < 3; i++)
    shape(
      "M" + (720 + i * 300) + " 498 l-440 222 h100 l445 -222Z",
      "#ffffff34",
    );
  c.fillStyle = gradient(0, 0, 720, 0, "#032e29a8", "#042b2600");
  c.fillRect(0, 0, 1280, 720);
  const set = document.createElement("canvas");
  set.width = 1280;
  set.height = 720;
  set.getContext("2d").drawImage(canvas, 0, 0);
  window.frame = (i) => {
    const t = i / 24,
      ease = (a, b) => smooth((t - a) / (b - a));
    c.save();
    const zoom = 1 + 0.045 * ease(0, 12);
    c.translate(650, 380);
    c.scale(zoom, zoom);
    c.translate(-650, -380);
    c.drawImage(set, 0, 0);
    const chapter = t < 4 ? 0 : t < 8 ? 1 : t < 13 ? 2 : 3;
    const start = [0, 4, 8, 13][chapter],
      end = [4, 8, 13, 16][chapter];
    const fade = Math.min(
      chapter ? ease(start, start + 0.32) : 1,
      chapter === 3 ? 1 : 1 - ease(end - 0.27, end),
    );
    c.save();
    c.globalAlpha = fade;
    c.translate(87, 110 + 12 * (1 - fade));
    c.fillStyle = "#a6ffd4";
    c.font = "bold 23px Arial";
    c.fillText(
      "0" + (chapter + 1) + "   /   04      INJ CALCIUM BOOSTER",
      0,
      0,
    );
    c.fillStyle = white;
    c.font = "bold 65px Georgia";
    c.fillText(
      ["25 g powder", "250 ml milk", "Stir well", "Ready to enjoy"][chapter],
      0,
      89,
    );
    c.font = "32px Arial";
    c.fillText(
      [
        "Add the powder to your glass.",
        "Pour the milk over the powder.",
        "Mix until smooth.",
        "Your drink is ready.",
      ][chapter],
      0,
      152,
    );
    c.restore();
    c.filter = "blur(12px)";
    oval(465, 616, 165, 16, "#02282260");
    oval(852, 618, 200, 21, "#04252475");
    c.filter = "none";
    c.drawImage(pack, 288, 292, 400, 367);
    c.translate(893, 0);
    const level = ease(4.85, 7.54),
      y = 587 - 215 * level - 34 * ease(1.58, 3.4);
    const body = "M-145 270 Q-141 440 -118 593 Q0 638 118 593 Q141 440 145 270";
    shape(
      body,
      gradient(
        -145,
        0,
        145,
        0,
        "#ebffffb0",
        "#b1d5cd33",
        "#29685e30",
        "#edfffa60",
        "#ffffffc4",
      ),
      "#e3fff8",
      4,
    );
    oval(0, 270, 145, 24, "#1b4f4238");
    const pour = t - 4,
      stream = ease(4.55, 4.92) - ease(7.04, 7.33);
    if (t >= 4 && t < 8) {
      c.save();
      c.translate(0, 90 - 250 * (1 - ease(4, 4.58) + ease(7.34, 8)));
      c.rotate(-0.32 + 0.4 * stream);
      shape(
        "M0 0 L37 -76 L90 -224 L312 -199 L235 -16 Q210 50 0 0",
        gradient(0, -210, 0, 25, "#c2e6de", "#fffffa", "#b4d3d0", "#edf9ef"),
        "#e6fff7",
        4,
      );
      shape("M0 0 Q54 -68 75 -124 Q110 -24 0 0", "#71988e");
      c.restore();
    }
    const spoon = ease(8, 8.92) - ease(12, 12.96);
    const phase = 2 * PI * 4 * ease(8.8, 12.15),
      sx = sin(phase) * 75,
      sy = cos(phase) * 11;
    if (t >= 8 && t < 13) {
      c.save();
      c.translate(sx, 464 - (1 - spoon) * 625 + sy);
      c.rotate(0.18 + sx * 0.001);
      shape("M-11 0 L-14 -361 Q0 -388 14 -361 L11 0Z", metal);
      oval(
        0,
        0,
        38,
        59,
        gradient(-40, 0, 40, 0, "#c5e4e4", "#55827a", "#faffff"),
      );
      c.restore();
    }
    c.save();
    c.clip(new Path2D(body));
    const mix = ease(9, 12);
    if (level > 0) {
      c.fillStyle = gradient(
        -133,
        0,
        133,
        0,
        "#b9cfc9",
        "#f8f6e6",
        "#fffef6",
        "#eef1df",
        "#b8cdc8",
      );
      c.fillRect(-140, y, 280, 591 - y);
      oval(0, 591, 110, 15, "#e9ebe0");
      oval(0, y, 110 + level * 26, 19, white);
    }
    if (stream > 0 || (pour < 3.6 && pour > 3.33)) {
      for (let j = 0; j < 16; j++) {
        const a = (t * 2.5 + j / 16) % 1;
        oval(
          (j % 2 ? 1 : -1) * a * 70,
          y - 4 * a * (1 - a) * (20 + noise(j) * 30),
          4,
          6,
          white,
        );
      }
    }
    const powder = ease(1.63, 3.3) - mix;
    if (t < 5.7) {
      const amount = ease(1.63, 3.38) * (1 - ease(4.8, 5.65));
      if (amount > 0) {
        oval(-9, 587, 101 * amount, 16 * amount, "#e5d4ac");
        oval(-11, 586 - 24 * amount, 95 * amount, 30 * amount, "#faf3df");
        for (let j = 0; j < 380; j++) {
          const x = noise(j + 64) * 174 - 87;
          oval(
            -10 + x * amount,
            587 - (1 - Math.abs(x) / 113) * noise(j + 10) * 59 * amount,
            2.6,
            2.7,
            j % 4 ? "#fef7e7" : "#e6d8be",
          );
        }
      }
    }
    if (powder > 0 && level > 0) {
      for (let j = 0; j < 220; j++) {
        const a = noise(j) * PI * 2 + phase * 0.8,
          r = noise(j + 11) * 100 * powder;
        oval(
          cos(a) * r,
          y + sin(a) * r * 0.14 - 9 * noise(j + 50),
          2 + noise(j) * 5,
          3,
          j % 3 ? "#f1e7ce" : "#d5c7a8",
        );
      }
    }
    if (spoon > 0) {
      for (let j = 0; j < 25; j++) {
        const a = phase + j * 2.4,
          r = 30 + noise(j) * 85;
        oval(cos(a) * r, y + sin(a) * r * 0.13, 3, 1.8, "#adc9bcaa");
      }
      for (let j = 0; j < 4; j++) {
        c.beginPath();
        c.ellipse(0, y, 38 + j * 20, 6 + j * 3, 0, phase + j, phase + j + 3.9);
        c.strokeStyle = "rgba(123,171,166," + 0.44 * spoon + ")";
        c.lineWidth = 2.4;
        c.stroke();
      }
    }
    c.restore();
    if (pour > 0.55 && pour < 3.62) {
      const head = 90 + (y - 90) * ease(7.32, 7.61),
        tail = 90 + (y - 90) * ease(4.55, 4.9),
        w = stream * 11 + 3;
      shape(
        "M0 " + head + " Q-16 " + (head + tail) / 2 + " 0 " + tail,
        null,
        white,
        2 * w,
      );
    }
    if (t < 4) {
      const tip = ease(1, 2.6);
      c.save();
      c.translate(10 + 400 * (1 - ease(0, 0.9) + ease(3.08, 4)), 141);
      c.rotate(-tip * 1.19);
      shape(
        "M42 -3 L335 -17 Q351 -9 338 0 L38 16Z",
        gradient(0, -16, 0, 12, "#74968f", "#fff", "#58887b"),
      );
      if (tip < 1) oval(0, -2, 76, 41 * (1 - tip), white);
      shape(
        "M-80 0 H80 Q66 57 0 54 Q-66 57 -80 0",
        gradient(0, 0, 0, 57, "#f6ffff", "#90aaa6", "#3c625e", "#afc9c2"),
      );
      c.restore();
      for (let j = 0; j < 380; j++) {
        const a = (t - 1.03 - noise(j) * 1.6) / 0.62;
        if (a >= 0 && a < 1)
          oval(
            -30 + (noise(j + 200) - 0.5) * (25 + 55 * a),
            185 + (y - 185) * a * a,
            2 + noise(j) * 3,
            3,
            j % 3 ? white : "#e7dec2",
          );
      }
    }
    shape("M-145 270 C-134 302 134 302 145 270", null, "#f4fffd", 5);
    shape("M-145 270 C-134 238 134 238 145 270", null, "#e1fff7aa", 3);
    shape("M-124 304L-100 570L-89 576L-109 305Z", "#ffffff65");
    shape("M126 300L103 564", null, "#ffffffa8", 5);
    shape("M-113 594Q0 631 113 594", null, "#ffffffbe", 6);
    c.restore();
    c.fillStyle = "#ffffff44";
    c.fillRect(0, 713, 1280, 7);
    c.fillStyle = "#7bffca";
    c.fillRect(0, 713, (1280 * (i + 1)) / 384, 7);
    return canvas.toDataURL("image/jpeg", 0.93).split(",")[1];
  };
}
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage();
  await p.evaluate(
    prepare,
    "data:image/png;base64," +
      readFileSync("public/assets/product.png", "base64"),
  );
  const proc = spawn(
    ff.path,
    [
      "-y",
      "-loglevel",
      "error",
      "-f",
      "image2pipe",
      "-vcodec",
      "mjpeg",
      "-framerate",
      "24",
      "-i",
      "-",
      "-an",
      "-c:v",
      "libx264",
      "-pix_fmt",
      "yuv420p",
      "-crf",
      "19",
      "-movflags",
      "+faststart",
      "public/assets/videos/recipe.mp4",
    ],
    { stdio: ["pipe", "ignore", "inherit"] },
  );
  const done = once(proc, "close");
  for (let i = 0; i < 384; i++) {
    const frame = Buffer.from(
      await p.evaluate((i) => window.frame(i), i),
      "base64",
    );
    if (i === 46) writeFileSync("public/assets/recipe.jpg", frame);
    if (!proc.stdin.write(frame)) await once(proc.stdin, "drain");
  }
  proc.stdin.end();
  if ((await done)[0]) throw Error("Encoding failed");
} finally {
  await browser.close();
}
