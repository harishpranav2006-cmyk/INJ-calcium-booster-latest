const { execFileSync } = require("node:child_process");
const ffmpeg = require("@ffmpeg-installer/ffmpeg").path;
const run = (...args) =>
  execFileSync(ffmpeg, ["-loglevel", "error", "-y", ...args], {
    stdio: "inherit",
  });
const output = "public/assets/videos/breakfast.mp4";
run(
  "-i",
  "tools/pexels-13662132.mp4",
  "-vf",
  "hflip,eq=saturation=0.78:contrast=1.05",
  "-an",
  "-c:v",
  "libx264",
  "-crf",
  "20",
  "-pix_fmt",
  "yuv420p",
  "-movflags",
  "+faststart",
  output,
);
run("-i", output, "-frames:v", "1", "-q:v", "2", "public/assets/breakfast.jpg");
