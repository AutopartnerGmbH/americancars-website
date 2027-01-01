'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

// mobile.de liefert die Bilder in mehreren Größen, die Größe steckt im Link (mo-1024.jpg).
const size = (src: string, px: number) => src.replace(/mo-\d+\.jpg/, `mo-${px}.jpg`);

export default function Gallery({ images, alt, tag }: { images: string[]; alt: string; tag: string }) {
  const n = images.length;
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const x0 = useRef<number | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  const go = useCallback((d: number) => setI((c) => (c + d + n) % n), [n]);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'ArrowRight') go(1);
    };
    document.addEventListener('keydown', key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    return () => {
      document.removeEventListener('keydown', key);
      document.body.style.overflow = prev;
      opener.current?.focus();
    };
  }, [open, go]);

  const swipe = {
    onTouchStart: (e: React.TouchEvent) => { x0.current = e.touches[0].clientX; },
    onTouchEnd: (e: React.TouchEvent) => {
      if (x0.current === null || n < 2) return;
      const dx = e.changedTouches[0].clientX - x0.current;
      x0.current = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    },
  };

  if (n === 0) {
    return (
      <div className='gal'>
        <span className='ph'></span>
        <span className='tag'>{tag}</span>
      </div>
    );
  }

  return (
    <div className='galw'>
      <div className='gal' {...swipe}>
        <button type='button' ref={opener} className='galmain' onClick={() => setOpen(true)} aria-label={`Foto ${i + 1} von ${n} vergrößern`}>
          <img src={images[i]} alt={`${alt}, Foto ${i + 1} von ${n}`} width={1200} height={900} fetchPriority='high' />
        </button>
        <span className='tag'>{tag}</span>
        {n > 1 && (
          <>
            <button type='button' className='galnav prev' onClick={() => go(-1)} aria-label='Vorheriges Foto'>‹</button>
            <button type='button' className='galnav next' onClick={() => go(1)} aria-label='Nächstes Foto'>›</button>
            <span className='galcount' aria-hidden='true'>{i + 1} / {n}</span>
          </>
        )}
      </div>
      {n > 1 && (
        <div className='thumbs'>
          {images.map((src, k) => (
            <button type='button' key={src} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Foto ${k + 1} anzeigen`} aria-current={k === i}>
              <img src={size(src, 240)} alt={`${alt}, Vorschau ${k + 1}`} width={240} height={180} loading='lazy' />
            </button>
          ))}
        </div>
      )}
      {open && (
        <div className='lightbox' role='dialog' aria-modal='true' aria-label={`${alt}, Fotos`} onClick={() => setOpen(false)} {...swipe}>
          <button type='button' ref={closeBtn} className='lbclose' onClick={() => setOpen(false)} aria-label='Schließen'>×</button>
          <img src={size(images[i], 1600)} alt={`${alt}, Foto ${i + 1} von ${n}`} onClick={(e) => e.stopPropagation()} />
          {n > 1 && (
            <>
              <button type='button' className='galnav prev' onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label='Vorheriges Foto'>‹</button>
              <button type='button' className='galnav next' onClick={(e) => { e.stopPropagation(); go(1); }} aria-label='Nächstes Foto'>›</button>
              <span className='galcount' aria-hidden='true'>{i + 1} / {n}</span>
            </>
          )}
        </div>
      )}
    </div>
  );
}
