// Virtual kiyib ko‘rish: MediaPipe yuz nuqtalari + Three.js (bir vaqtda bir nechta odam uchun)
import * as THREE from 'three';
import { FaceLandmarker, FilesetResolver } from '@mediapipe/tasks-vision';
import { addLights, createGlasses, dispose } from './glasses';

const WASM = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/wasm';
const MODEL = 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';
const MAX_FACES = 5;

export async function loadDetector() {
  const files = await FilesetResolver.forVisionTasks(WASM);
  return FaceLandmarker.createFromOptions(files, {
    baseOptions: { modelAssetPath: MODEL },
    runningMode: 'VIDEO',
    numFaces: MAX_FACES,
  });
}

function createFaceSlot(scene) {
  // Ko‘rinmas "bosh": quloq ortidagi dastaklarni yashiradi
  const head = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), new THREE.MeshBasicMaterial({ colorWrite: false }));
  head.scale.set(2.05, 2.7, 1.9);
  head.position.set(0, -0.2, -2.3);
  head.renderOrder = -1;
  const anchor = new THREE.Group();
  anchor.add(head);
  anchor.visible = false;
  scene.add(anchor);
  return { anchor, head, model: null, wasVisible: false, dropOffset: 0 };
}

export function createScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -5000, 5000);
  camera.position.z = 2000;
  addLights(scene);

  const slots = Array.from({ length: MAX_FACES }, () => createFaceSlot(scene));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return {
    setProduct(product) {
      slots.forEach((slot) => {
        if (slot.model) {
          slot.anchor.remove(slot.model);
          dispose(slot.model);
        }
        slot.model = createGlasses(product);
        slot.anchor.add(slot.model);
      });
    },
    resize(w, h) {
      renderer.setSize(w, h, false);
      Object.assign(camera, { left: -w / 2, right: w / 2, top: h / 2, bottom: -h / 2 });
      camera.updateProjectionMatrix();
    },
    // Kameradagi barcha aniqlangan yuzlarga ko‘zoynak taqadi
    draw(faces, w, h) {
      const list = Array.isArray(faces) ? faces : [];
      slots.forEach((slot, idx) => {
        const landmarks = list[idx];
        const visible = Boolean(landmarks);
        if (visible && !slot.wasVisible && !reducedMotion) slot.dropOffset = 1.4;
        slot.wasVisible = visible;
        if (slot.dropOffset > 0.001) slot.dropOffset *= 0.84;
        else slot.dropOffset = 0;
        slot.anchor.visible = visible;

        if (landmarks) {
          const p = (i) => new THREE.Vector3((landmarks[i].x - 0.5) * w, (0.5 - landmarks[i].y) * h, -landmarks[i].z * w);
          const x = p(263).sub(p(33)).normalize();
          const up = p(10).sub(p(152)).normalize();
          const z = new THREE.Vector3().crossVectors(x, up).normalize();
          const y = new THREE.Vector3().crossVectors(z, x);
          const scale = p(454).distanceTo(p(234)) / 4.3;
          slot.anchor.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
          slot.anchor.position.copy(p(168)).addScaledVector(z, scale * 0.35).addScaledVector(y, scale * (-0.08 + slot.dropOffset));
          slot.anchor.scale.setScalar(scale);
        }
      });
      renderer.render(scene, camera);
    },
    destroy() {
      slots.forEach((slot) => {
        if (slot.model) dispose(slot.model);
        dispose(slot.head);
      });
      renderer.dispose();
    },
  };
}
