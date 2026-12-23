import gsap from "gsap";

const clamp = gsap.utils.clamp(0, 1);
const smooth = (x: number) => clamp(x) ** 2 * (3 - 2 * clamp(x));

// Bake clusters once. The animation draws the clusters along two curved streams.
function powderBrush(seed: number) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 128;
  const ctx = sprite.getContext("2d")!;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  for (let i = 0; i < 740; i++) {
    const a = random() * Math.PI * 2;
    const radius = random() ** 1.6 * 61;
    const x = 64 + Math.cos(a) * radius,
      y = 64 + Math.sin(a) * radius;
    const r = 0.35 + random() ** 3 * 1.9;
    ctx.fillStyle = "rgba(126,99,56,.25)";
    ctx.fillRect(x, y + 0.8, r, r);
    ctx.fillStyle = i % 4 ? "rgba(163,186,56,.94)" : "rgba(101,132,20,.8)";
    ctx.beginPath();
    ctx.arc(x, y, r * 0.7, 0, Math.PI * 2);
    ctx.fill();
  }
  return sprite;
}
// The foreground jar masks each disc as it crosses the lip.
function drawTablets(
  ctx: CanvasRenderingContext2D,
  time: number,
  width: number,
  height: number,
  cx: number,
  lip: number,
) {
  const radius = Math.min(width, height) * 0.025;
  const reach = Math.min(width * 0.43, height * 0.65);
  ctx.save();
  for (let i = 0; i < 12; i++) {
    const side = i % 2 ? 1 : -1;
    const row = Math.floor(i / 2);
    const spread = smooth((time - 0.18 - row * 0.046) / 0.94);
    const fall = clamp((time - 1.56 - i * 0.046) / 0.78);
    if (!spread || fall === 1) continue;
    const travel = 1 - (1 - fall) ** 2;
    const startY = height * (0.49 + spread * (row - 2.5) * 0.109);
    const x =
      cx +
      side *
        (reach * (0.96 - 0.15 * Math.abs(row - 2.5)) * spread * (1 - travel) +
          radius * travel);
    const y =
      startY +
      (lip + radius * 1.5 - startY) * fall * fall -
      Math.sin(Math.PI * fall) *
        Math.max(0, startY - lip + height * 0.13) *
        0.67;
    const r =
      radius *
      (0.82 + 0.18 * Math.cos(i)) *
      Math.sqrt(spread) *
      (1 - 0.32 * fall);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(side * (spread * 2.4 + fall * 4 + row + time * 0.6));
    ctx.scale(1, 0.75 + 0.21 * Math.sin(i + time * 4));
    ctx.globalAlpha = smooth((1 - fall) * 7);
    ctx.fillStyle = "#527219";
    ctx.beginPath();
    ctx.arc(0, r * 0.24, r, 0, 2 * Math.PI);
    ctx.fill();
    const face = ctx.createLinearGradient(0, -r, 0, r);
    face.addColorStop(0, "#c2d665");
    face.addColorStop(1, "#738d22");
    ctx.fillStyle = face;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = "#74862c";
    ctx.fillRect(-r * 0.84, -r * 0.05, r * 1.68, r * 0.1);
    ctx.restore();
  }
  ctx.restore();
}
export function powderScene(root: HTMLElement) {
  const canvas = root.querySelector<HTMLCanvasElement>(".powder")!;
  const jar = root.querySelector<HTMLElement>(".assembly")!;
  const ctx = canvas.getContext("2d")!;
  const brushes = [13, 37, 113, 211].map(powderBrush);
  let frame: ((...args: number[]) => void) | undefined;
  if (
    !location.hash &&
    window.scrollY <= 4 &&
    typeof WebAssembly !== "undefined"
  ) {
    void fetch("/powder.wasm")
      .then((response) => response.arrayBuffer())
      .then((bytes) =>
        WebAssembly.instantiate(bytes, {
          env: {
            sin: Math.sin,
            draw(i: number, x: number, y: number, size: number, alpha: number) {
              ctx.globalAlpha = alpha;
              ctx.drawImage(
                brushes[i % 4],
                x - size / 2,
                y - size / 2,
                size,
                size,
              );
            },
          },
        }),
      )
      .then(({ instance }) => {
        frame = instance.exports.frame as (...args: number[]) => void;
      })
      .catch(() => {
        // Keep using the canvas fallback when WebAssembly is unavailable.
      });
  }
  const play = { time: 4 };
  let width = 0,
    height = 0,
    px = 0,
    py = 0,
    visible = true,
    last = -1;
  const resize = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = Math.min(devicePixelRatio, width < 768 ? 1 : 1.35);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize();
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  observer.observe(canvas);
  function move(e: PointerEvent) {
    px = e.clientX / width - 0.5;
    py = e.clientY / height - 0.5;
  }
  root.addEventListener("pointermove", move);
  function paint(clock: number) {
    if (!visible || document.hidden) return;
    const time = play.time;
    if (time >= 4 && clock - last < 0.045) return;
    last = clock;
    const box = jar.getBoundingClientRect();
    const top = box.top - canvas.getBoundingClientRect().top;
    const cx = box.left + box.width * 0.5;
    const cy = top + box.height * 0.49;
    const mobile = width < 768;
    ctx.clearRect(0, 0, width, height);
    const count = mobile ? 86 : 180;
    if (time < 2.85 && frame) {
      frame(time, width, height, cx, top + 0.23 * box.height, count);
    } else if (time < 2.85) {
      for (let i = 0; i < count; i++) {
        const side = i % 2 ? 1 : -1;
        const u = (i * 0.618034) % 1;
        const delay = u * 0.24;
        const emerge = smooth((time - delay) / 0.56);
        const spread = smooth((time - 0.65 - delay) / 0.84);
        const back = smooth((time - 2.02 - delay) / 0.57);
        const depth = 0.68 + 0.4 * Math.sin(2.41 * i + time * 1.4);
        const range = width * (0.12 + 0.31 * u);
        const x =
          width * 0.5 +
          side * (range * spread + Math.cos(i * 3.6) * width * 0.036 * emerge);
        const y =
          height * 0.49 +
          height *
            (0.058 * Math.sin(i * 2.1) * emerge +
              0.18 * spread * Math.sin(5 * u + side * 0.9 + time) -
              0.1 * Math.sin(spread * Math.PI));
        const dx = x + (cx - x) * back;
        const dy =
          y +
          (top + 0.23 * box.height - y) * back -
          Math.sin(back * Math.PI) * height * 0.1;
        const size =
          Math.min(width, height) *
          (0.07 + 0.145 * depth) *
          emerge *
          (1 - 0.73 * back);
        ctx.globalAlpha = emerge * (1 - smooth((back - 0.82) / 0.18)) * 0.87;
        ctx.drawImage(brushes[i % 4], dx - size / 2, dy - size / 2, size, size);
      }
    }
    if (time < 2.86)
      drawTablets(ctx, time, width, height, cx, top + 0.245 * box.height);
    if (time > 2.86) {
      const count = mobile ? 12 : 24;
      for (let i = 0; i < count; i++) {
        const u = i / count;
        const angle =
          2 * Math.PI * u +
          0.09 * Math.sin(clock * 0.5 + i) +
          window.scrollY * 0.00045;
        const d = 0.82 + 0.15 * Math.sin(clock * 0.5 + i * 3);
        const size = (0.055 + 0.064 * d) * box.height;
        const x =
          cx +
          box.height * (0.316 + 0.035 * Math.sin(i)) * Math.cos(angle) +
          px * 16 * d;
        const y = cy + box.height * 0.37 * Math.sin(angle) + py * 14 * d;
        ctx.globalAlpha =
          smooth((time - 2.86) / 0.88) * (0.16 + 0.09 * Math.cos(i));
        ctx.drawImage(brushes[i % 4], x - size / 2, y - size / 2, size, size);
      }
    }
    ctx.globalAlpha = 1;
  }
  gsap.ticker.add(paint);
  return {
    play,
    dispose() {
      gsap.ticker.remove(paint);
      resizeObserver.disconnect();
      observer.disconnect();
      root.removeEventListener("pointermove", move);
      ctx.clearRect(0, 0, width, height);
    },
  };
}
