// Aylantiriladigan 3D ko‘rinish: qismlar yig‘ilishi, model almashishi va scroll bilan burilish
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { addLights, applyAssembly, createGlasses, dispose } from '../three/glasses';
import GlassesArt from './GlassesArt';

export default function Viewer3D({ product, scrollSync = false }) {
  const box = useRef(null);
  const apiRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFailed(true);
      return undefined;
    }

    const host = box.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(3.5, 1.6, 8.5);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    host.appendChild(renderer.domElement);
    addLights(scene);

    const pivot = new THREE.Group();
    pivot.position.z = 0.8;
    scene.add(pivot);

    let activeModel = createGlasses(product);
    pivot.add(activeModel);

    let phase = reduced ? 'idle' : 'enter';
    let phaseTime = performance.now();
    let pendingProduct = null;
    let scrollTarget = 0;

    if (!reduced) applyAssembly(activeModel, 0);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotate = !reduced;
    controls.autoRotateSpeed = 2.2;

    const onScroll = () => {
      if (!scrollSync || reduced) return;
      const ratio = Math.min(1, window.scrollY / 700);
      scrollTarget = ratio * Math.PI * 1.15;
    };
    if (scrollSync) window.addEventListener('scroll', onScroll, { passive: true });

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = camera.aspect < 1.3 ? 35 * (1.3 / camera.aspect) : 35;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    apiRef.current = {
      swap(nextProduct) {
        if (reduced) {
          pivot.remove(activeModel);
          dispose(activeModel);
          activeModel = createGlasses(nextProduct);
          pivot.add(activeModel);
          return;
        }
        pendingProduct = nextProduct;
        phase = 'exit';
        phaseTime = performance.now();
      },
    };

    renderer.setAnimationLoop(() => {
      const now = performance.now();
      const dt = (now - phaseTime) / 1000;

      if (phase === 'exit') {
        const p = Math.min(1, dt / 0.22);
        pivot.rotation.y = p * Math.PI * 0.85;
        pivot.scale.setScalar(1 - p * 0.45);
        if (p >= 1 && pendingProduct) {
          pivot.remove(activeModel);
          dispose(activeModel);
          activeModel = createGlasses(pendingProduct);
          applyAssembly(activeModel, 0);
          pivot.add(activeModel);
          pendingProduct = null;
          phase = 'enter';
          phaseTime = now;
        }
      } else if (phase === 'enter') {
        const p = Math.min(1, dt / 0.75);
        applyAssembly(activeModel, p);
        pivot.rotation.y = (1 - p) * -Math.PI * 0.75 + scrollTarget;
        pivot.scale.setScalar(0.7 + p * 0.3);
        if (p >= 1) {
          pivot.scale.setScalar(1);
          phase = 'idle';
        }
      } else if (scrollSync && !reduced) {
        pivot.rotation.y += (scrollTarget - pivot.rotation.y) * 0.08;
      }

      controls.update();
      renderer.render(scene, camera);
    });

    return () => {
      apiRef.current = null;
      if (scrollSync) window.removeEventListener('scroll', onScroll);
      renderer.setAnimationLoop(null);
      observer.disconnect();
      controls.dispose();
      dispose(activeModel);
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [scrollSync]);

  const firstId = useRef(product.id);
  useEffect(() => {
    if (firstId.current === product.id) return;
    firstId.current = product.id;
    apiRef.current?.swap(product);
  }, [product]);

  if (failed) return <GlassesArt product={product} />;
  return <div ref={box} className="aspect-[4/3] w-full cursor-grab touch-none [&>canvas]:h-full [&>canvas]:w-full" role="img" aria-label={`${product.name} 3D`} />;
}
