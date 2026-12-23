import * as T from "three";
export async function pack(canvas, source, studio = false) {
  const photo = new Image();
  photo.src = source;
  await photo.decode();
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(960, 880, false);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(34, 960 / 880, 0.1, 50);
  camera.position.set(0, 1.25, 8.25);
  camera.lookAt(0, 0, 0);
  const jar = new T.Group();
  scene.add(jar);
  const paint = document.createElement("canvas");
  paint.width = 3072;
  paint.height = 1000;
  const c = paint.getContext("2d");
  // Unwrap the photographed label around the front of the cylinder.
  c.fillStyle = "#78b90b";
  c.fillRect(0, 0, paint.width, paint.height);
  c.textAlign = "center";
  for (let i = -560; i < 560; i++) {
    const a = (i * Math.PI) / 1120;
    const x = 560 + 349 * Math.sin(a);
    const y = 480 + 54 * Math.cos(a);
    c.drawImage(photo, x, y, 2, 633 + 26 * Math.cos(a), 1536 + i, 0, 1, 1000);
  }

  // The back panel wraps across the cylindrical texture seam.
  for (const x of [0, 3072]) {
    c.fillStyle = "#074839";
    c.fillRect(x - 314, 85, 628, 95);
    c.fillStyle = "white";
    c.font = "bold 46px Arial";
    c.fillText("NUTRITION DETAILS", x, 148);
    const rows = [
      ["Energy", "244.5 kcal"],
      ["Carbohydrate", "26.53 g"],
      ["Protein", "10.23 g"],
      ["Fat", "10.23 g"],
      ["Calcium", "638.5 mg"],
      ["Magnesium", "96.5 mg"],
      ["Potassium", "607.8 mg"],
    ];
    rows.forEach(([key, value], i) => {
      const y = 185 + i * 87;
      c.fillStyle = i % 2 ? "#cce6de" : "#fff";
      c.fillRect(x - 314, y, 628, 86);
      c.font = "bold 37px Arial";
      c.fillStyle = "#103f34";
      c.textAlign = "left";
      c.fillText(key, x - 292, y + 56);
      c.textAlign = "right";
      c.fillText(value, x + 292, y + 56);
    });
    c.textAlign = "center";
    c.font = "32px Arial";
    c.fillText("Selected values from the INJ guide", x, 875);
  }
  c.fillStyle = "#074839";
  c.font = "bold 54px Arial";
  c.fillText("PREPARATION", 755, 201);
  for (const [i, t] of ["25 g powder", "+", "250 ml milk"].entries()) {
    c.font = "bold 56px Georgia";
    c.fillText(t, 755, 380 + i * 115);
  }
  c.fillRect(540, 704, 430, 4);
  c.font = "42px Arial";
  c.fillText("Stir until smooth", 755, 810);
  c.font = "bold 64px Georgia";
  c.fillText("INJ EXPORTS", 2320, 460);
  c.font = "42px Arial";
  c.fillText("Vellore, Tamil Nadu", 2320, 556);
  const label = new T.CanvasTexture(paint);
  label.colorSpace = T.SRGBColorSpace;
  label.anisotropy = 8;
  function band(y, height) {
    const strip = document.createElement("canvas");
    strip.width = 1024;
    strip.height = height;
    const ctx = strip.getContext("2d");
    ctx.drawImage(photo, 260, y, 600, height, 0, 0, 1024, height);
    const map = new T.CanvasTexture(strip);
    map.colorSpace = T.SRGBColorSpace;
    map.wrapS = T.MirroredRepeatWrapping;
    map.repeat.x = 4;
    map.offset.x = 0.5;
    return new T.MeshBasicMaterial({ map });
  }
  const powder = band(466, 37);
  powder.map.wrapT = T.MirroredRepeatWrapping;
  powder.map.repeat.y = 17;
  const steel = band(181, 192);
  const trim = new T.MeshStandardMaterial({
    color: 0xd4d1ce,
    metalness: 0.28,
    roughness: 0.32,
  });
  function mesh(g, m, y = 0, parent = jar) {
    const o = new T.Mesh(g, m);
    o.position.y = y;
    parent.add(o);
    return o;
  }
  const body = new T.CylinderGeometry(1.08, 1.08, 2.58, 160);
  mesh(body, powder, -0.49);
  mesh(
    new T.CylinderGeometry(1.085, 1.085, 1.97, 160, 1, true),
    new T.MeshBasicMaterial({ map: label }),
    -0.46,
  ).rotation.y = Math.PI;
  const lid = new T.Group();
  jar.add(lid);
  mesh(
    new T.CylinderGeometry(1.09, 1.09, 0.82, 160),
    [steel, trim, trim],
    1.32,
    lid,
  );
  for (const y of [0.91, 1.73]) {
    mesh(new T.TorusGeometry(1.067, 0.024, 12, 128), trim, y, lid).rotation.x =
      Math.PI / 2;
  }
  for (const y of [-1.77, 0.78, 0.85]) {
    mesh(new T.TorusGeometry(1.04, 0.041, 12, 128), trim, y).rotation.x =
      Math.PI / 2;
  }
  scene.add(
    new T.HemisphereLight(
      studio ? 0xfafaf5 : 0xffffff,
      studio ? 0xa7c4a0 : 0xb8cec6,
      1.55,
    ),
  );
  let rim;
  for (const [x, y, z, p] of [
    [-4, 6, 5, 2.55],
    [3, 2, -3, 4],
    [4, 1, 4, 0.65],
  ]) {
    const l = new T.DirectionalLight(0xffffff, p);
    l.position.set(x, y, z);
    if (studio && z > 0) {
      l.color.set(x < 0 ? 0xfff4d8 : 0x82c4af);
      l.intensity *= x < 0 ? 1.12 : 1.35;
    }
    if (z < 0) rim = l;
    scene.add(l);
  }
  function draw(
    t,
    angle = 0,
    tilt = 0,
    distance = 8.25,
    rimColor = studio ? "#d6bc83" : "#ffffff",
    lightX = 3,
  ) {
    rim.color.set(rimColor);
    rim.position.x = lightX;
    camera.position.z = distance;
    camera.lookAt(0, 0, 0);
    jar.rotation.set(
      tilt + 0.09 * Math.sin(t),
      angle + 0.42 * Math.sin(t),
      -0.14 + 0.12 * Math.cos(t),
    );
    jar.position.y = 0.13 * Math.sin(t) - lid.position.y * 0.45;
    renderer.render(scene, camera);
  }
  return {
    draw,
    setOpening(progress) {
      lid.position.y = 0.88 * progress;
      lid.rotation.y = -2.4 * progress;
      camera.position.y = 1.25 + progress;
    },
    dispose() {
      scene.traverse((o) => {
        o.geometry?.dispose();
        if (o.material && !Array.isArray(o.material)) o.material.dispose();
      });
      powder.map.dispose();
      steel.map.dispose();
      steel.dispose();
      label.dispose();
      renderer.dispose();
    },
  };
}
