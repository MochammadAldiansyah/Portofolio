import { useEffect, useRef } from 'react';

interface ComicChapterIntroProps {
  chapter?: string;
  title?: string;
  label?: string;
  note?: string;
  titleId?: string;
}

export function ComicTechIntro({
  chapter = '04', title = 'Tech Stack', label = 'Galeri keahlian',
  note = 'Teknologi dan tools yang saya gunakan untuk membangun aplikasi web.',
  titleId = 'tech-gallery-title',
}: ComicChapterIntroProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current, stage = stageRef.current;
    if (!track || !stage) return;
    const cover = stage.querySelector<HTMLElement>('.tech-intro-cover')!;
    const fold = stage.querySelector<SVGSVGElement>('.tech-intro-fold')!;
    const paper = fold.querySelector<SVGPathElement>('.tech-intro-paper')!;
    const edge = fold.querySelector<SVGPathElement>('.tech-intro-edge')!;
    const shadow = fold.querySelector<SVGPathElement>('.tech-intro-shadow')!;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, visible = false;
    const draw = () => {
      frame = 0;
      if (!visible || reduced.matches || document.hidden) return;
      const height = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (height * .9 - track.getBoundingClientRect().top) / (height * 1.25)));
      const p = progress * progress * (3 - 2 * progress);
      const bend = Math.sin(p * Math.PI);
      const top = Math.max(0, Math.min(1000, p * 1000 - bend * 85));
      const bottom = Math.max(0, Math.min(1000, p * 1000 + bend * 85));
      const curl = bend * 150;
      cover.style.clipPath = `polygon(${top / 10}% 0, 100% 0, 100% 100%, ${bottom / 10}% 100%)`;
      cover.style.visibility = p >= 1 ? 'hidden' : 'visible';
      fold.style.opacity = String(Math.min(1, bend * 8));
      paper.setAttribute('d', `M ${top} 0 L ${bottom} 1000 C ${bottom + curl * .25} 830 ${top + curl * 1.15} 250 ${top + curl * .45} 0 Z`);
      edge.setAttribute('d', `M ${top} 0 L ${bottom} 1000`);
      shadow.setAttribute('d', `M ${top} 0 L ${bottom} 1000 L ${bottom - curl * .42} 1000 L ${top - curl * .42} 0 Z`);
      const ink = Math.max(0, Math.min(1, (p - .25) / .65));
      stage.style.setProperty('--intro-ink', String(ink));
      stage.style.setProperty('--intro-rise', `${(1 - ink) * 18}px`);
    };
    const schedule = () => {
      if (!frame && visible && !reduced.matches && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const sync = () => {
      if (reduced.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        track.classList.remove('tech-intro-ready');
      } else {
        track.classList.add('tech-intro-ready');
        schedule();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
      else { cancelAnimationFrame(frame); frame = 0; }
    });
    observer.observe(track);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('visibilitychange', schedule);
    reduced.addEventListener('change', sync);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('visibilitychange', schedule);
      reduced.removeEventListener('change', sync);
      track.classList.remove('tech-intro-ready');
    };
  }, []);

  return (
    <div ref={trackRef} className="tech-intro-track">
      <div ref={stageRef} className="tech-intro-stage">
        <div className="tech-intro-content">
          <div className="tech-archive-strip" aria-hidden="true">
            <span>Bab {chapter} / {label}</span><span>{chapter} · Arsip</span>
          </div>
          <header className="tech-archive-heading">
            <div>
              <span className="case-kicker">{label}</span>
              <h2 id={titleId}>{title}</h2>
            </div>
            <p className="tech-archive-note">{note}</p>
          </header>
          <div className="tech-intro-rule" aria-hidden="true"><i /><span>01 — 03</span></div>
        </div>
        <div className="tech-intro-cover" aria-hidden="true">
          <div><small>{label}</small><strong>{chapter}</strong><span>Scroll untuk membuka</span></div>
        </div>
        <svg className="tech-intro-fold" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="tech-intro-paper" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#b8a384" /><stop offset=".28" stopColor="#f8efd9" />
              <stop offset=".7" stopColor="#e8d9b9" /><stop offset="1" stopColor="#8e7659" />
            </linearGradient>
            <linearGradient id="tech-intro-shadow" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#211207" stopOpacity=".42" /><stop offset="1" stopColor="#211207" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="tech-intro-shadow" fill="url(#tech-intro-shadow)" />
          <path className="tech-intro-paper" fill="url(#tech-intro-paper)" stroke="#3a291a" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          <path className="tech-intro-edge" fill="none" stroke="#342317" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </div>
  );
}
