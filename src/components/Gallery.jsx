// Rasmlar to‘ri va Lightbox (klaviatura: chap, o‘ng, Escape)
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useApp } from '../hooks/useApp';

export default function Gallery({ items, masonry = false }) {
  const { t } = useApp();
  const [index, setIndex] = useState(null);
  const dialog = useRef(null);
  const step = (d) => setIndex((i) => (i + d + items.length) % items.length);
  const open = index !== null;

  useEffect(() => { if (open && !dialog.current.open) dialog.current.showModal(); }, [open]);
  const onKey = (e) => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); };

  return (
    <>
      <div className={masonry ? 'columns-2 gap-3 md:columns-3' : 'grid grid-cols-2 gap-3 md:grid-cols-4'}>
        {items.map((img, i) => (
          <button type="button" key={img.src} onClick={() => setIndex(i)} className="zoom mb-3 block w-full cursor-zoom-in overflow-hidden rounded-3xl">
            <img src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" className={masonry ? 'h-auto w-full' : 'aspect-square h-full w-full object-cover'} />
          </button>
        ))}
      </div>
      {open && (
        <dialog ref={dialog} onClose={() => setIndex(null)} onKeyDown={onKey} className="page m-auto max-w-[95vw] bg-transparent p-0 backdrop:bg-black/85">
          <img src={items[index].src} alt={items[index].alt} width={items[index].width} height={items[index].height} className="max-h-[75vh] w-auto max-w-full rounded-2xl" />
          <div className="mt-3 flex justify-center gap-3">
            <button type="button" className="btn" onClick={() => step(-1)} aria-label={t('prev')}><ChevronLeft /></button>
            <button type="button" className="btn" onClick={() => dialog.current.close()} aria-label={t('close')}><X /></button>
            <button type="button" className="btn" onClick={() => step(1)} aria-label={t('next')}><ChevronRight /></button>
          </div>
        </dialog>
      )}
    </>
  );
}
