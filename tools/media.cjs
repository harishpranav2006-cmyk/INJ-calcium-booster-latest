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
  "-filter_complex",
  "[0:v]trim=end_frame=284,setpts=PTS-STARTPTS,hflip,eq=saturation=0.78:contrast=1.05,split[a][b];" +
    "[a]trim=start=0.64,setpts=PTS-STARTPTS[main];" +
    "[b]trim=start=0:end=0.64,format=yuva420p,fade=t=in:st=0:d=0.64:alpha=1,setpts=PTS+10.08/TB[tail];" +
    "[main][tail]overlay=eof_action=pass,format=yuv420p",
  "-an",
  "-c:v",
  "libx264",
  "-g",
  "25",
  "-crf",
  "20",
  "-pix_fmt",
  "yuv420p",
  "-movflags",
  "+faststart",
  output,
);
run("-i", output, "-frames:v", "1", "-q:v", "2", "public/assets/breakfast.jpg");
