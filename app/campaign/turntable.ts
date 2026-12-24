export function startTurntable(
  root: HTMLElement,
  pose: { turn: number; open: number },
  onPause: (paused: boolean) => void,
) {
  const pack = root.querySelector<HTMLElement>(".hero-pack")!;
  const canvas = pack.querySelector<HTMLCanvasElement>(".turntable")!;
  const skip = root.querySelector<HTMLButtonElement>(".skip-intro")!;
  if (!window.WebGL2RenderingContext) return () => {};
  let progress = 0,
    target = 0,
    dragged = false;
  function setLid(open: boolean) {
    target = open ? 1 : 0;
    resume();
  }
  let paused = false,
    angle = 0,
    tilt = 0;
  const events = new AbortController();
  const options = { signal: events.signal };
  function pause(value: boolean) {
    paused = value;
    onPause(paused);
    pack.classList.toggle("holding", paused);
    resume();
  }
  let origin = { x: 0, y: 0, angle: 0, tilt: 0 };
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      dragged = false;
      canvas.setPointerCapture(e.pointerId);
      origin = { x: e.clientX, y: e.clientY, angle, tilt };
    },
    options,
  );
  canvas.addEventListener(
    "pointermove",
    (e) => {
      if (!canvas.hasPointerCapture(e.pointerId)) return;
      if (
        !dragged &&
        Math.hypot(e.clientX - origin.x, e.clientY - origin.y) < 6
      )
        return;
      dragged = true;
      if (!paused) pause(true);
      angle = origin.angle + ((e.clientX - origin.x) * 8) / canvas.clientWidth;
      tilt = Math.max(
        -0.35,
        Math.min(0.35, origin.tilt + (e.clientY - origin.y) * 0.005),
      );
      resume();
    },
    options,
  );
  canvas.addEventListener(
    "pointerup",
    (e) => {
      if (canvas.hasPointerCapture(e.pointerId) && !dragged) setLid(!target);
    },
    options,
  );
  canvas.addEventListener(
    "lostpointercapture",
    () => {
      if (paused) pause(false);
    },
    options,
  );
  let cancelled = false,
    visible = false,
    frame = 0,
    previous = 0,
    elapsed = 0;
  let model: Awaited<ReturnType<typeof import("../pack").pack>> | undefined;
  function draw(now: number) {
    if (cancelled || !visible || !model || document.hidden) return;
    if (previous && now - previous < 33) {
      frame = requestAnimationFrame(draw);
      return;
    }
    const delta = previous ? Math.min(70, now - previous) : 0;
    if (!paused && !pose.turn) elapsed += delta;
    previous = now;
    // Ease through the back panel, then linger on the front label.
    const cycle = (elapsed * Math.PI) / 8000;
    if (!paused && !pose.turn)
      angle += ((delta * Math.PI) / 8000) * (1 - 0.78 * Math.cos(cycle));
    const step = delta / 850;
    progress = target
      ? Math.min(1, progress + step)
      : Math.max(0, progress - step);
    const lift = progress * progress * (3 - 2 * progress);
    const { turn, open } = pose;
    const raised = lift * (1 - turn) + open;
    const rotation =
      angle +
      turn * (Math.round(angle / (2 * Math.PI)) * 2 * Math.PI - angle + 0.22) +
      Math.sin(turn * Math.PI) * 1.6;
    model.setOpening(raised);
    model.draw(
      0,
      rotation,
      tilt * (1 - lift) * (1 - turn) + open * 0.26,
      8.25 + raised * 1.65 - turn * 0.28,
    );
    pack.classList.add("rotating");
    if (!paused || progress !== target) frame = requestAnimationFrame(draw);
  }
  function resume() {
    cancelAnimationFrame(frame);
    previous = 0;
    if (visible && model && !document.hidden && skip.hidden)
      frame = requestAnimationFrame(draw);
  }
  const observer = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    resume();
  });
  observer.observe(pack);
  const intro = new MutationObserver(resume);
  intro.observe(skip, { attributes: true, attributeFilter: ["hidden"] });
  document.addEventListener("visibilitychange", resume);
  function lost() {
    cancelAnimationFrame(frame);
    pack.classList.remove("rotating", "holding");
    visible = false;
  }
  canvas.addEventListener("webglcontextlost", lost);
  function load() {
    if (
      cancelled ||
      !canvas.getContext("webgl2", {
        alpha: true,
        antialias: true,
        preserveDrawingBuffer: true,
      })
    )
      return;
    import("../pack")
      .then((m) =>
        cancelled ? undefined : m.pack(canvas, "/assets/inj-jar.jpg", true),
      )
      .then((scene) => {
        if (cancelled) return scene?.dispose();
        model = scene;
        resume();
      })
      .catch(lost);
  }
  const loadTimer = window.setTimeout(load, skip.hidden ? 0 : 2450);
  return () => {
    cancelled = true;
    window.clearTimeout(loadTimer);
    setLid(false);
    events.abort();
    lost();
    observer.disconnect();
    intro.disconnect();
    document.removeEventListener("visibilitychange", resume);
    canvas.removeEventListener("webglcontextlost", lost);
    model?.dispose();
  };
}
