// Virtual kiyib ko‘rish sahifasi (kamera + MediaPipe + Three.js)
import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Camera, CameraOff } from 'lucide-react';
import { useApp } from '../hooks/useApp';
import { useSeo } from '../hooks/useSeo';
import { products } from '../data/products';
import { createScene, loadDetector } from '../three/tryOn';

export default function TryOn() {
  const { t } = useApp();
  const [params] = useSearchParams();
  const initial = products.find((p) => p.id === params.get('model')) ?? products[0];
  const [selected, setSelected] = useState(initial);
  const [active, setActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  useSeo(t('tryon'), t('faceHint'));

  useEffect(() => {
    sceneRef.current?.setProduct(selected);
  }, [selected]);

  useEffect(() => {
    if (!active) return undefined;
    let cancelled = false;
    let stream;
    let raf;
    let detector;
    const video = videoRef.current;
    const canvas = canvasRef.current;

    (async () => {
      try {
        setLoading(true);
        setError(false);
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
        if (cancelled) { stream.getTracks().forEach((tr) => tr.stop()); return; }
        video.srcObject = stream;
        await video.play();
        const scene = createScene(canvas);
        sceneRef.current = scene;
        scene.setProduct(selected);
        scene.resize(video.videoWidth || 640, video.videoHeight || 480);
        detector = await loadDetector();
        if (cancelled) return;
        setLoading(false);
        const loop = () => {
          if (cancelled) return;
          if (video.readyState >= 2) {
            const res = detector.detectForVideo(video, performance.now());
            scene.draw(res.faceLandmarks, video.videoWidth, video.videoHeight);
          }
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
      } catch {
        if (!cancelled) {
          setError(true);
          setLoading(false);
          setActive(false);
        }
      }
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      stream?.getTracks().forEach((tr) => tr.stop());
      detector?.close?.();
      sceneRef.current?.destroy?.();
      sceneRef.current = null;
    };
  }, [active]);

  return (
    <div className="wrap section space-y-6">
      <h1>{t('tryon')}</h1>
      <p className="muted">{t('faceHint')}</p>
      <div className="card mx-auto max-w-2xl space-y-4">
        <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-black/90">
          <video ref={videoRef} playsInline muted className="h-full w-full -scale-x-100 object-cover" />
          <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100" />
          {!active && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center text-white">
              <Camera size={42} />
              {error && <p className="text-sm text-amber-300">{t('camErr')}</p>}
              <button type="button" className="btn" onClick={() => setActive(true)}>{t('startCam')}</button>
            </div>
          )}
          {loading && active && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-sm font-bold text-white">
              {t('loadingCam')}
            </div>
          )}
        </div>
        {active && (
          <button type="button" className="btn-ghost w-full" onClick={() => setActive(false)}>
            <CameraOff size={18} />{t('stopCam')}
          </button>
        )}
        <div className="flex flex-wrap justify-center gap-2">
          {products.map((p) => (
            <button type="button" key={p.id} className="btn-ghost text-sm" aria-pressed={p.id === selected.id} onClick={() => setSelected(p)}>
              {p.name}
            </button>
          ))}
        </div>
        <div className="text-center">
          <Link to={`/contact?product=${selected.id}`} className="btn">{t('order')} — {selected.name}</Link>
        </div>
      </div>
    </div>
  );
}
