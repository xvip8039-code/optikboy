// Kirish (Loading) animatsiyasi: bir sessiyada bir marta 3D ko‘zoynak 360° aylanadi va linza ichidan saytga kiriladi
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useApp } from '../hooks/useApp';
import { products } from '../data/products';
import { addLights, createGlasses, dispose } from '../three/glasses';
import GlassesArt from './GlassesArt';

const KEY = 'pg-intro-done';

export default function IntroLoader() {
  const { t } = useApp();
  const [visible, setVisible] = useState(() => {
    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      return !reduced && !sessionStorage.getItem(KEY);
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const hostRef = useRef(null);

  const finish = () => {
    try { sessionStorage.setItem(KEY, '1'); } catch { /* sessiya yopiq */ }
    setExiting(true);
    window.setTimeout(() => setVisible(false), 550);
  };

  useEffect(() => {
    if (!visible) return undefined;
    const duration = 2300;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        try { sessionStorage.setItem(KEY, '1'); } catch { /* sessiya yopiq */ }
        setExiting(true);
        window.setTimeout(() => setVisible(false), 550);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible]);

  useEffect(() => {
    if (!visible || webglFailed) return undefined;
    const host = hostRef.current;
    if (!host) return undefined;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.4, 8.2);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(host.clientWidth || 320, host.clientHeight || 240, false);
    host.appendChild(renderer.domElement);
    addLights(scene);
    const model = createGlasses(products[0]);
    scene.add(model);

    const start = performance.now();
    renderer.setAnimationLoop(() => {
      const elapsed = (performance.now() - start) / 1000;
      model.rotation.y = elapsed * Math.PI * 0.9;
      model.rotation.x = Math.sin(elapsed * 2) * 0.12;
      if (exiting) {
        camera.position.z = Math.max(0.6, camera.position.z - 0.36);
        model.scale.multiplyScalar(1.04);
      }
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      dispose(model);
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [visible, exiting, webglFailed]);

  if (!visible) return null;

  return (
    <div
      className={`intro-overlay fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-(--color-bg) px-4 ${exiting ? 'intro-exit' : ''}`}
      role="status"
      aria-live="polite"
    >
      <div className="w-72 max-w-[82vw]">
        {webglFailed ? (
          <div className="float"><GlassesArt product={products[0]} /></div>
        ) : (
          <div ref={hostRef} className="aspect-4/3 w-full [&>canvas]:h-full [&>canvas]:w-full" />
        )}
      </div>
      <p className="font-[Fredoka] text-2xl font-bold tracking-wider sm:text-3xl">
        PREMIUM <span className="accent">GLASSES</span>
      </p>
      <div className="w-56 space-y-2 text-center">
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-(--color-line)">
          <progress className="h-full w-full appearance-none accent-(--color-accent)" max="100" value={progress} />
        </div>
        <p className="accent font-[Fredoka] text-xl font-bold">{progress}%</p>
      </div>
      <button type="button" className="btn-ghost text-sm" onClick={finish}>
        {t('skip')}
      </button>
    </div>
  );
}
