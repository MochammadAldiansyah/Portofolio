import { useEffect, useId, useRef } from 'react';
import { experienceData } from '../../data/portfolioData';
import type { ExperienceItem } from '../../types/portfolio';
import './comic-milestone.css';

function JourneyArt({ item }: { item: ExperienceItem }) {
  const id = 'journey-hatch-' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const hatch = `url(#${id})`;
  const index = experienceData.indexOf(item);
  return (
    <svg viewBox="0 0 320 150" className="journey-art" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width="5" height="5" patternUnits="userSpaceOnUse">
          <rect width="5" height="5" fill="var(--cream)" />
          <path d="M-1 1 L1 -1 M0 5 L5 0 M4 6 L6 4" stroke="var(--ink)" strokeWidth="1" />
        </pattern>
      </defs>
      <g stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M17 125 Q90 117 163 125 T305 124" fill="none" />
        <g fill="none" strokeWidth="1" opacity=".7">
          <path d="M23 132 L58 130 M69 135 L105 133 M223 133 L270 130 M278 119 L301 115" />
          <path d="M29 47 L54 55 M20 60 L49 66 M35 78 L54 80 M270 43 L297 32 M275 54 L307 47" />
        </g>
        {index === 0 && <>
          <path d="M65 72 L160 32 255 72 248 78 72 78 Z" fill="var(--ochre)" />
          <path d="M77 78 L77 120 243 120 243 78 Z" fill="var(--cream)" />
          <path d="M77 78 L91 83 91 120 77 120 Z M229 83 L243 78 243 120 229 120 Z" fill={hatch} />
          <path d="M139 120 L139 91 Q160 76 181 91 L181 120 Z" fill="var(--ochre)" />
          {[99, 192].map(x => <g key={x}><path d={`M${x} 87 h28 v21 h-28 Z`} fill={hatch} /><path d={`M${x + 14} 87 v21 M${x} 97 h28`} fill="none" /></g>)}
          <circle cx="160" cy="60" r="9" fill="var(--cream)" /><path d="M160 54 v7 l5 3" fill="none" />
        </>}
        {index === 1 && <>
          <path d="M67 97 Q103 80 159 103 Q211 80 253 97 L253 114 Q208 99 159 123 Q110 101 67 114 Z" fill="var(--ochre)" />
          <path d="M71 88 Q109 75 159 96 Q208 75 248 88 L248 106 Q204 94 159 117 Q111 96 71 106 Z" fill="var(--cream)" />
          <path d="M71 88 Q112 70 159 96 L159 117 Q111 92 71 106 Z" fill={hatch} />
          <path d="M159 96 L159 117 M174 99 Q211 83 239 91 M174 105 Q210 90 239 98" fill="none" strokeWidth="1.2" />
          <path d="M92 75 L102 32 139 39 130 83 Z" fill="var(--ochre)" /><path d="M102 32 L139 39 136 46 100 39 Z" fill="var(--cream)" />
          <path d="M195 71 l27 -43 6 4 -27 43 Z" fill="var(--red)" />
        </>}
        {index === 2 && <>
          <path d="M74 34 L234 28 238 100 78 107 Z" fill="var(--ochre)" />
          <path d="M83 42 L226 37 229 92 86 98 Z" fill="var(--cream)" />
          <path d="M103 54 l-9 9 9 7 M122 53 l9 7 -9 9 M115 50 l-6 24 M145 54 l64 -3 M145 63 l51 -3 M145 72 l61 -3" fill="none" />
          <path d="M135 105 L136 114 107 120 202 117 177 111 177 103 Z" fill={hatch} />
          <path d="M69 121 L226 115 244 126 83 132 Z" fill="var(--ochre)" />
        </>}
        {index === 3 && <>
          <path d="M64 42 L245 34 247 115 67 122 Z" fill="var(--ochre)" />
          <path d="M73 51 L236 44 238 107 76 114 Z" fill="var(--cream)" />
          <path d="M74 51 L236 44 236 56 74 64 Z" fill={hatch} />
          <path d="M88 75 L143 72 144 101 89 104 Z M158 72 l63 -3 M158 80 l51 -3 M158 89 l58 -3" fill="none" />
          <path d="M111 95 L111 81 M104 87 L118 86 M104 95 L118 94" stroke="var(--red)" fill="none" />
          <path d="M101 123 L214 118 233 127 117 133 Z" fill={hatch} />
        </>}
        {index === 4 && <>
          <path d="M56 49 L117 35 172 51 229 35 264 49 264 113 225 125 171 109 116 125 56 111 Z" fill="var(--cream)" />
          <path d="M117 35 L116 125 171 109 172 51 Z" fill={hatch} />
          <path d="M229 35 L225 125 M66 91 Q89 66 117 79 T173 76 T230 64 T255 75" fill="none" />
          <path d="M79 102 Q104 85 134 99 T182 86 T239 87" fill="none" stroke="var(--red)" strokeDasharray="4 5" strokeWidth="3" />
          <circle cx="239" cy="87" r="6" fill="var(--red)" /><circle cx="79" cy="102" r="5" fill="var(--ochre)" />
        </>}
      </g>
      <text x="15" y="145" fontSize="10" fill="var(--ink)" fontFamily="Special Elite, Courier New, monospace">FIG. 0{index + 1}</text>
    </svg>
  );
}

function CompassDrawing() {
  return (
    <svg viewBox="0 0 140 140" className="journey-compass" aria-hidden="true">
      <g stroke="var(--ink)" strokeWidth="2" fill="none">
        <circle cx="70" cy="70" r="48" /><circle cx="70" cy="70" r="40" strokeWidth="1" />
        {Array.from({ length: 24 }, (_, i) => <path key={i} d="M70 23 v6" transform={`rotate(${i * 15} 70 70)`} />)}
        <g className="journey-compass-needle">
          <path d="M70 15 L78 62 125 70 78 78 70 125 62 78 15 70 62 62 Z" fill="var(--cream)" />
          <path d="M70 15 L78 62 70 70 Z M125 70 L78 78 70 70 Z M70 125 L62 78 70 70 Z M15 70 L62 62 70 70 Z" fill="var(--red)" />
        </g>
        <circle cx="70" cy="70" r="5" fill="var(--ochre)" />
      </g>
    </svg>
  );
}

const mapViews = [
  {
    name: 'landscape', box: '0 0 1000 650',
    route: 'M80 490 C150 520 155 320 310 330 S455 490 560 360 S690 170 810 210 S890 155 930 90',
    stops: [[80, 490], [310, 330], [560, 360], [810, 210], [930, 90]],
  },
  {
    name: 'portrait', box: '0 0 440 760',
    route: 'M45 640 C110 640 75 490 160 470 S210 360 285 355 S355 250 300 210 S340 135 395 90',
    stops: [[45, 640], [160, 470], [285, 355], [300, 210], [395, 90]],
  },
];

function JourneyMapPage() {
  return (
    <div className="journey-map-page" aria-hidden="true">
      {mapViews.map(view => (
        <svg key={view.name} className={`journey-map-view journey-map-${view.name}`}
          viewBox={view.box} preserveAspectRatio="none">
          <g className="journey-map-contours" fill="none" stroke="var(--ink)" strokeWidth="1.4">
            {Array.from({ length: 11 }, (_, i) => <path key={i}
              d={`M ${-110 + i * 19} 420 C ${-80 + i * 19} 290 ${35 + i * 19} 200 ${90 + i * 19} 230 S ${235 + i * 19} 315 ${150 + i * 19} 393 S ${25 + i * 19} 485 ${-110 + i * 19} 420`} />)}
            {Array.from({ length: 9 }, (_, i) => <path key={i}
              d={`M ${480 + i * 15} 760 C ${425 + i * 15} 625 ${500 + i * 15} 480 ${650 + i * 15} 492 S ${850 + i * 15} 600 ${1040 + i * 15} 455`} />)}
          </g>
          <g fill="none" stroke="var(--ink)" strokeLinecap="round" opacity=".7">
            <path d="M35 190 l48 -44 25 22 39 -36 58 49 M48 198 l34 -32 23 15 M126 157 l20 -19 34 36"
              strokeWidth="2.5" />
            <path d="M82 146 l10 20 M146 132 l-8 28 M30 210 l78 -4 M116 205 l65 -3" strokeWidth="1.2" />
            <path d="M610 80 l39 -31 25 16 28 -29 48 42 M649 49 l8 20 M702 36 l-9 31" strokeWidth="2" />
          </g>
          <path d={view.route} fill="none" stroke="var(--ink)" strokeWidth="8" opacity=".2" vectorEffect="non-scaling-stroke" />
          <path className="journey-map-trace" d={view.route} pathLength="1" fill="none"
            stroke="var(--red)" strokeWidth="4" strokeLinecap="round" />
          {view.stops.map(([x, y], i) => <g key={i} className="journey-map-stop">
            <circle cx={x} cy={y} r="8" fill="var(--cream)" stroke="var(--ink)" strokeWidth="2.5" />
            <circle cx={x} cy={y} r="3" fill="var(--red)" />
          </g>)}
          <g className="journey-map-nib">
            <path d="M0 -13 L9 0 0 13 -9 0 Z" fill="var(--ochre)" stroke="var(--ink)" strokeWidth="2" />
          </g>
        </svg>
      ))}
      <div className="journey-map-caption"><small>Bab 06 / Arsip perjalanan</small><strong>Peta perjalanan</strong></div>
      <div className="journey-map-key">● &nbsp; Pendidikan &amp; proyek</div>
    </div>
  );
}

function JourneyIntro() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const track = trackRef.current, stage = stageRef.current;
    if (!track || !stage) return;
    const views = [...stage.querySelectorAll<SVGSVGElement>('.journey-map-view')].map(svg => {
      const trace = svg.querySelector<SVGPathElement>('.journey-map-trace')!;
      return {
        trace, length: trace.getTotalLength(),
        nib: svg.querySelector<SVGGElement>('.journey-map-nib')!,
        stops: [...svg.querySelectorAll<SVGGElement>('.journey-map-stop')],
      };
    });
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    const smooth = (v: number) => v * v * (3 - 2 * v);
    let frame = 0, visible = false;
    const draw = () => {
      frame = 0;
      if (!visible || reduced.matches || document.hidden) return;
      const lead = window.innerHeight * .55;
      const p = clamp((lead - track.getBoundingClientRect().top) / Math.max(1, lead + track.offsetHeight - stage.offsetHeight));
      const enter = smooth(clamp(p / .3));
      const close = smooth(clamp((p - .62) / .28));
      const route = smooth(clamp((p - .12) / .48));
      const title = smooth(clamp((p - .66) / .3));
      const compass = smooth(clamp((p - .6) / .38));
      stage.style.setProperty('--map-cut', `${(1 - enter * (1 - close)) * 100}%`);
      stage.style.setProperty('--trace-offset', String(1 - route));
      stage.style.setProperty('--journey-title-opacity', String(title));
      stage.style.setProperty('--journey-title-rise', `${(1 - title) * 25}px`);
      stage.style.setProperty('--compass-turn', `${-270 * (1 - compass)}deg`);
      for (const view of views) {
        const point = view.trace.getPointAtLength(view.length * route);
        view.nib.setAttribute('transform', `translate(${point.x} ${point.y})`);
        view.stops.forEach((stop, i) => { stop.style.opacity = String(clamp((route - i / (view.stops.length - 1)) * 18)); });
      }
    };
    const schedule = () => {
      if (!frame && visible && !reduced.matches && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const sync = () => {
      track.classList.toggle('journey-intro-motion', !reduced.matches);
      if (reduced.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        views.forEach(view => view.stops.forEach(stop => stop.removeAttribute('style')));
      } else schedule();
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
      track.classList.remove('journey-intro-motion');
    };
  }, []);
  return (
    <div className="journey-intro-track" ref={trackRef}>
      <div className="journey-intro-stage" ref={stageRef}>
        <header className="journey-intro-content">
          <div className="journey-intro-title">
            <span className="case-kicker">Bab 06 / Peta perjalanan</span>
            <h2 id="journey-title">Milestone</h2>
            <p>Jejak pendidikan dan proyek yang membentuk perjalanan saya.</p>
          </div>
          <div className="journey-compass-wrap"><CompassDrawing /></div>
        </header>
        <JourneyMapPage />
      </div>
    </div>
  );
}

export function ComicMilestone() {
  const sectionRef = useRef<HTMLElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const mobileRouteRef = useRef<SVGPathElement>(null);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const panels = [...section.querySelectorAll<HTMLElement>('.journey-reveal')];
    const list = section.querySelector<HTMLElement>('.journey-list')!;
    let frame = 0, visible = false;
    const draw = () => {
      frame = 0;
      if (!visible || reduced.matches || document.hidden) return;
      const rect = list.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight * .72 - rect.top) / rect.height));
      for (const path of [routeRef.current, mobileRouteRef.current]) {
        if (path) path.style.strokeDashoffset = String(1 - progress);
      }
    };
    const schedule = () => { if (!frame && visible && !reduced.matches && !document.hidden) frame = requestAnimationFrame(draw); };
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('journey-visible');
          reveal.unobserve(entry.target);
        }
      }
    }, { threshold: .16 });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
      else { cancelAnimationFrame(frame); frame = 0; }
    });
    const sync = () => {
      section.classList.toggle('journey-motion', !reduced.matches);
      if (reduced.matches) {
        reveal.disconnect();
        cancelAnimationFrame(frame);
        frame = 0;
      } else {
        panels.forEach(panel => { if (!panel.classList.contains('journey-visible')) reveal.observe(panel); });
        schedule();
      }
    };
    observer.observe(section);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('visibilitychange', schedule);
    reduced.addEventListener('change', sync);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reveal.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('visibilitychange', schedule);
      reduced.removeEventListener('change', sync);
      section.classList.remove('journey-motion');
    };
  }, []);

  return (
    <section id="journey" className="comic-journey" ref={sectionRef} aria-labelledby="journey-title">
      <JourneyIntro />
      <div className="journey-inner">
        <div className="journey-list">
          <svg className="journey-route" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
            <path className="journey-route-base" d="M50 0 C43 95 57 110 50 200 S43 310 50 400 S57 510 50 600 S43 710 50 800 S57 910 50 1000" />
            <path ref={routeRef} className="journey-route-ink" pathLength="1" d="M50 0 C43 95 57 110 50 200 S43 310 50 400 S57 510 50 600 S43 710 50 800 S57 910 50 1000" />
          </svg>
          <svg className="journey-route-mobile" viewBox="0 0 24 1000" preserveAspectRatio="none" aria-hidden="true">
            <path className="journey-route-base" d="M12 0 Q7 125 12 250 T12 500 T12 750 T12 1000" />
            <path ref={mobileRouteRef} className="journey-route-ink" pathLength="1" d="M12 0 Q7 125 12 250 T12 500 T12 750 T12 1000" />
          </svg>
          {experienceData.map((item, index) => (
            <article key={item.id} className={`journey-stop journey-reveal ${index % 2 ? 'journey-stop-right' : ''}`}>
              <span className="journey-node" aria-hidden="true">0{index + 1}</span>
              <div className="journey-margin" aria-hidden="true"><span>0{index + 1} / 0{experienceData.length}</span><strong>{item.period}</strong></div>
              <div className="journey-card">
                <div className="journey-art-frame"><JourneyArt item={item} /></div>
                <div className="journey-copy">
                  <div className="journey-meta"><span>{item.badge || item.category}</span><span>{item.period}</span></div>
                  <h3>{item.role}</h3>
                  <p className="journey-org">{item.organization}</p>
                  <p>{item.description}</p>
                  {!!item.highlights?.length && <ul className="journey-highlights">
                    {item.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
                  </ul>}
                  <div className="journey-tags">{item.tech.map(tech => <span key={tech}>{tech}</span>)}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
