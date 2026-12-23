import * as T from "three";
export async function pack(canvas, source, studio = false) {
  const logo = new Image();
  logo.src = source;
  await logo.decode();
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
  c.fillStyle = "#effbf6";
  c.fillRect(0, 0, 3072, 1000);
  c.fillStyle = "#408a73";
  for (const y of [15, 970]) c.fillRect(0, y, 3072, 10);
  c.globalCompositeOperation = "multiply";
  c.drawImage(logo, 1366, 55, 340, 226);
  c.globalCompositeOperation = "source-over";
  c.textAlign = "center";
  for (const [txt, y, font, color] of [
    ["CALCIUM", 447, "bold 144px Georgia", "#063e32"],
    ["BOOSTER", 588, "bold 134px Georgia", "#063e32"],
    ["N U T R I T I O N   P O W D E R", 705, "bold 32px Arial", "#205e4f"],
    ["250 g", 886, "bold 60px Georgia", "#133e32"],
  ]) {
    c.fillStyle = color;
    c.font = font;
    c.fillText(txt, 1536, y);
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
  const pine = new T.MeshStandardMaterial({
    color: 0x074839,
    roughness: studio ? 0.41 : 0.32,
  });
  const trim = new T.MeshStandardMaterial({
    color: 0xbce1d7,
    metalness: studio ? 0.08 : 0.48,
    roughness: studio ? 0.38 : 0.23,
  });
  function mesh(g, m, y = 0, parent = jar) {
    const o = new T.Mesh(g, m);
    o.position.y = y;
    parent.add(o);
    return o;
  }
  const profile = [
    [0, -1.68],
    [1.08, -1.68],
    [1.18, -1.66],
    [1.235, -1.59],
    [1.25, -1.5],
    [1.25, 1.05],
    [1.235, 1.13],
    [1.18, 1.2],
    [1.06, 1.27],
    [1.06, 1.48],
    [0.98, 1.48],
    [0.98, 1.34],
    [0, 1.34],
  ];
  mesh(
    new T.LatheGeometry(
      profile.map((p) => new T.Vector2(...p)),
      128,
    ),
    pine,
  );
  mesh(
    new T.CylinderGeometry(1.255, 1.255, 2.13, 160, 1, true),
    new T.MeshStandardMaterial({ map: label, roughness: 0.6 }),
    -0.21,
  ).rotation.y = Math.PI;
  const lid = new T.Group();
  jar.add(lid);
  mesh(
    new T.CylinderGeometry(0.98, 0.98, 0.02, 96),
    new T.MeshStandardMaterial({ color: 0xffefd2, roughness: 1 }),
    1.35,
  );
  for (const [r, y, h, m] of [
    [1.18, 1.53, 0.42, pine],
    [1.19, 1.31, 0.065, trim],
    [1.17, 1.75, 0.04, trim],
    [1.23, -1.56, 0.04, trim],
  ])
    mesh(new T.CylinderGeometry(r, r, h, 128), m, y, y > 0 ? lid : jar);
  for (let i = 0; i < 128; i++) {
    const a = (i * Math.PI) / 64;
    const rib = mesh(new T.BoxGeometry(0.019, 0.33, 0.022), pine, 1.54, lid);
    rib.position.x = Math.sin(a) * 1.18;
    rib.position.z = Math.cos(a) * 1.18;
    rib.rotation.y = a;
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
        o.material?.dispose();
      });
      label.dispose();
      renderer.dispose();
    },
  };
}
