import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
export function mount(host, onError) {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xedece2);
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(13, 8, 6);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 2, 0);
  controls.maxPolarAngle = Math.PI / 2;
  controls.maxDistance = 35;
  controls.enablePan = false;
  controls.update();
  const sun = new THREE.DirectionalLight(0xfff2df, 3);
  sun.position.set(6, 9, 4);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xe7d4bb, 2), sun);
  function draw() {
    renderer.render(scene, camera);
  }
  controls.addEventListener("change", draw);
  const observer = new ResizeObserver(() => {
    camera.aspect = host.clientWidth / host.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(host.clientWidth, host.clientHeight);
    draw();
  });
  observer.observe(host);
  let disposed = false;
  function release(root) {
    root.traverse((o) => {
      o.geometry?.dispose();
      o.material?.dispose();
    });
  }
  new GLTFLoader().load(
    "/assets/showroom.glb",
    (gltf) => {
      if (disposed) return release(gltf.scene);
      scene.add(gltf.scene);
      draw();
    },
    undefined,
    onError,
  );
  return () => {
    disposed = true;
    observer.disconnect();
    controls.dispose();
    release(scene);
    renderer.dispose();
    renderer.domElement.remove();
  };
}
