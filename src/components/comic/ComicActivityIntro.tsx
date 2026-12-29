import { useEffect, useRef, type CSSProperties } from 'react';

const bars = Array.from({ length: 60 }, (_, i) => {
  const col = i % 12, row = Math.floor(i / 12);
  const height = ((col * 7 + row * 11 + col * row * 3) % 9) * 6;
  return { x: 70 + col * 24 - row * 12, y: 142 + col * 7 + row * 8, col, height };
}).sort((a, b) => a.y - b.y);

function SkylineDrawing() {
  return (
    <svg className="activity-intro-drawing" viewBox="0 0 420 300" aria-hidden="true" focusable="false">
      <g className="activity-intro-speed" fill="none" stroke="var(--ink)" strokeWidth="1.2">
        <path d="M18 116 L56 128 M12 133 L50 142 M20 153 L53 157 M28 175 L54 173 M365 89 L401 69 M373 100 L410 84 M375 114 L409 105 M382 132 L414 127" />
        <path d="M33 210 L61 219 M317 268 L360 280 M62 92 L88 86" />
      </g>
      <path d="M70 142 L358 226 L298 266 L10 182 Z" fill="#e0d7c0" stroke="var(--ink)" strokeWidth="2.5" />
      <g stroke="var(--ink)" strokeWidth="1" opacity=".42" fill="none">
        {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M ${70 + i * 24} ${142 + i * 7} l -60 40`} />)}
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${70 - i * 12} ${142 + i * 8} l 288 84`} />)}
      </g>
      {bars.map(({ x, y, col, height }, i) => height > 0 && (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="activity-intro-bar" style={{ '--bar-delay': `${250 + col * 45}ms` } as CSSProperties}
            stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round">
            <path d={`M-10 7 L10 13 L10 ${13 - height} L-10 ${7 - height} Z`} fill="#30a14e" />
            <path d={`M10 13 L20 6 L20 ${6 - height} L10 ${13 - height} Z`} fill="#216e39" />
            <path d={`M0 ${-height} L20 ${6 - height} L10 ${13 - height} L-10 ${7 - height} Z`} fill="#9be9a8" />
          </g>
        </g>
      ))}
      <g fill="var(--ink)" fontFamily="Special Elite, Courier New, monospace" fontSize="12">
        <text x="17" y="287">FIG. 05 / SKYLINE</text>
      </g>
    </svg>
  );
}

export function ComicActivityIntro() {
  const trackRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        track.classList.add('activity-intro-entered');
        observer.disconnect();
      }
    }, { threshold: .18, rootMargin: '0px 0px -8% 0px' });
    const sync = () => {
      if (reduced.matches) {
        track.classList.remove('activity-intro-motion');
        observer.disconnect();
      } else if (!track.classList.contains('activity-intro-entered')) {
        track.classList.add('activity-intro-motion');
        observer.observe(track);
      }
    };
    sync();
    reduced.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener('change', sync);
      track.classList.remove('activity-intro-motion', 'activity-intro-entered');
    };
  }, []);
  return (
    <div className="activity-intro-track" ref={trackRef}>
      <div className="activity-intro-stage">
        <div className="activity-intro-layout">
          <header className="activity-intro-heading">
            <span className="case-kicker">Bab 05 / Arsip kontribusi</span>
            <h2 id="activity-title">Aktivitas GitHub</h2>
            <p>Rekam jejak kontribusi kode dalam peta harian dan skyline 3D.</p>
          </header>
          <div className="activity-intro-art"><SkylineDrawing /></div>
        </div>
      </div>
    </div>
  );
}
