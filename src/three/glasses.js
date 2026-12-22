// Ko‘zoynakning 3D modeli koddan yasaladi; yig‘ilish animatsiyasi uchun qismlar belgilanadi
import * as THREE from 'three';

function outline(shape) {
  const points = [];
  for (let i = 0; i < 64; i += 1) {
    const a = (i / 64) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    let x = c * 0.85;
    let y = s * 0.8;
    if (shape === 'square') { x = Math.sign(c) * Math.abs(c) ** 0.45 * 0.9; y = Math.sign(s) * Math.abs(s) ** 0.45 * 0.62; }
    if (shape === 'aviator') { x = c * 0.92; y = s * (s < 0 ? 0.92 : 0.6) - (s < 0 ? 0.06 * c : 0); }
    if (shape === 'cat') { x = c * 0.92; y = s * 0.56 + (s > 0 && c > 0 ? 0.34 * c * s : 0); }
    points.push(new THREE.Vector2(x, y));
  }
  return points;
}

const tube = (points, radius, material, closed = false) => new THREE.Mesh(
  new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points, closed), 80, radius, 10, closed), material,
);

const tagPart = (mesh, x, y, z) => {
  mesh.userData.basePos = mesh.position.clone();
  mesh.userData.flyOffset = new THREE.Vector3(x, y, z);
  return mesh;
};

export function createGlasses({ shape, frame, lens }) {
  const group = new THREE.Group();
  const frameMat = new THREE.MeshStandardMaterial({ color: frame, metalness: 0.55, roughness: 0.3 });
  const lensMat = new THREE.MeshStandardMaterial({ color: lens, transparent: true, opacity: 0.55, metalness: 0.3, roughness: 0.08, side: THREE.DoubleSide, depthWrite: false });
  const radius = shape === 'aviator' ? 0.05 : 0.085;
  for (const side of [-1, 1]) {
    // side=-1 chap linza, tashqi qirra ko‘zgudek aks etadi
    const pts = outline(shape).map((p) => new THREE.Vector2(p.x * side, p.y));
    const rim = tagPart(tube(pts.map((p) => new THREE.Vector3(p.x + side * 1.12, p.y, 0)), radius, frameMat, true), side * 1.6, 0.9, 1.2);
    const glass = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(pts)), lensMat);
    glass.position.x = side * 1.12;
    tagPart(glass, side * 0.9, -1.2, 2.2);
    const temple = tagPart(tube([
      new THREE.Vector3(side * 1.98, 0.25, 0), new THREE.Vector3(side * 2.2, 0.25, -0.35),
      new THREE.Vector3(side * 2.25, 0.2, -2.3), new THREE.Vector3(side * 2.18, -0.35, -2.9),
    ], 0.065, frameMat), side * 2.2, 0.4, -2.2);
    group.add(rim, glass, temple);
  }
  const bridge = tagPart(tube([new THREE.Vector3(-0.3, 0.2, 0), new THREE.Vector3(0, 0.45, 0.08), new THREE.Vector3(0.3, 0.2, 0)], 0.065, frameMat), 0, 1.6, 0.5);
  group.add(bridge);
  if (shape === 'aviator') {
    group.add(tagPart(tube([new THREE.Vector3(-0.6, 0.6, 0), new THREE.Vector3(0, 0.66, 0.05), new THREE.Vector3(0.6, 0.6, 0)], 0.035, frameMat), 0, 1.9, 0.5));
  }
  return group;
}

export function applyAssembly(group, progress) {
  const ease = 1 - (1 - Math.min(1, Math.max(0, progress))) ** 3;
  group.traverse((child) => {
    if (child.userData.basePos && child.userData.flyOffset) {
      child.position.copy(child.userData.basePos).addScaledVector(child.userData.flyOffset, 1 - ease);
    }
  });
}

export function addLights(scene) {
  scene.add(new THREE.HemisphereLight(0xffffff, 0x665544, 2.2));
  const sun = new THREE.DirectionalLight(0xffffff, 2);
  sun.position.set(3, 5, 6);
  scene.add(sun);
}

export function dispose(object) {
  object.traverse((child) => { child.geometry?.dispose(); child.material?.dispose(); });
}
