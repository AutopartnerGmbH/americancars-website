'use client';
import { useEffect } from 'react';

// Entwurf: dünne Fortschrittslinie oben und Überschriften, die beim Scrollen hochgleiten.
export default function ScrollFx() {
  useEffect(() => {
    const bar = document.documentElement;
    let raf = 0;
    const upd = () => {
      raf = 0;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.setProperty('--sp', String(h > 0 ? Math.min(1, window.scrollY / h) : 0));
    };
    const onS = () => { if (!raf) raf = requestAnimationFrame(upd); };
    window.addEventListener('scroll', onS, { passive: true });
    upd();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('hd-in'); io.unobserve(e.target); } }), { threshold: 0.2 });
      document.querySelectorAll<HTMLElement>('main h2, main .intro p').forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        el.classList.add('hd');
        io.observe(el);
      });
    }
    return () => window.removeEventListener('scroll', onS);
  }, []);
  return null;
}
