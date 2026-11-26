import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const RING  = 100;
    const DOT   = 14;
    const LERP  = 0.09; // ring trail speed

    let mouseX = -300, mouseY = -300;
    let ringX  = -300, ringY  = -300;
    let raf;

    // ── instant dot ──
    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform =
          `translate(${mouseX - DOT / 2}px, ${mouseY - DOT / 2}px)`;
      }
    };

    // ── lerp ring ──
    const loop = () => {
      ringX += (mouseX - ringX) * LERP;
      ringY += (mouseY - ringY) * LERP;
      if (ringRef.current) {
        ringRef.current.style.transform =
          `translate(${ringX - RING / 2}px, ${ringY - RING / 2}px)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    loop();

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Glowing Ring — trails behind */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width: 100, height: 100,
          borderRadius: '50%',
          background: 'transparent',
          border: '2px solid #0ff',
          boxShadow: [
            'inset 0 0 12px 4px rgba(0,255,255,0.20)',
            '0 0 10px 4px rgba(0,220,255,0.55)',
            '0 0 30px 10px rgba(0,180,255,0.28)',
            '0 0 60px 18px rgba(0,140,255,0.13)',
          ].join(','),
          pointerEvents: 'none',
          zIndex: 999999,
          willChange: 'transform',
          transition: 'opacity 0.3s',
        }}
      />

      {/* Bright Dot — snaps instantly */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width: 14, height: 14,
          borderRadius: '50%',
          background: 'radial-gradient(circle, #ffffff 0%, #22d3ee 55%, #0ea5e9 100%)',
          boxShadow: [
            '0 0  6px 2px rgba(255,255,255,0.90)',
            '0 0 14px 5px rgba(34,211,238,0.80)',
            '0 0 28px 8px rgba(14,165,233,0.50)',
          ].join(','),
          pointerEvents: 'none',
          zIndex: 999999,
          willChange: 'transform',
        }}
      />
    </>
  );
}
