import { useEffect, useRef, useState } from 'react';
import { projectsData } from '../../data/portfolioData';
import { startLenisScroll, stopLenisScroll } from '../../hooks/useLenisSmoothScroll';
import type { Project } from '../../types/portfolio';
import './comic-cases.css';

const clamp = (value: number) => Math.max(0, Math.min(1, value));

function CasePageTurn() {
  const trackRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const foldRef = useRef<SVGSVGElement>(null);
  const backRef = useRef<SVGPathElement>(null);
  const dotsRef = useRef<SVGPathElement>(null);
  const edgeRef = useRef<SVGPathElement>(null);
  const shadowRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const track = trackRef.current, cover = coverRef.current, fold = foldRef.current;
    const back = backRef.current, dots = dotsRef.current, edge = edgeRef.current, shadow = shadowRef.current;
    if (!track || !cover || !fold || !back || !dots || !edge || !shadow) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, visible = false;
    const draw = () => {
      frame = 0;
      if (!visible || reduced.matches || document.hidden) return;
      const lead = window.innerHeight * 0.12;
      const distance = track.offsetHeight - window.innerHeight + lead;
      const progress = clamp((lead - track.getBoundingClientRect().top) / Math.max(1, distance));
      const eased = progress * progress * (3 - 2 * progress);
      const bend = Math.sin(eased * Math.PI);
      const top = Math.max(0, Math.min(1000, 1000 * (1 - eased) + bend * 90));
      const bottom = Math.max(0, Math.min(1000, 1000 * (1 - eased) - bend * 90));
      const curl = bend * 150;
      cover.style.clipPath = `polygon(0 0, ${top / 10}% 0, ${bottom / 10}% 100%, 0 100%)`;
      cover.style.visibility = progress >= 1 ? 'hidden' : 'visible';
      fold.style.opacity = String(Math.min(1, bend * 7));
      const backPath = `M ${top} 0 L ${bottom} 1000 C ${bottom - curl * 0.25} 830 ${top - curl * 1.15} 250 ${top - curl * 0.45} 0 Z`;
      back.setAttribute('d', backPath);
      dots.setAttribute('d', backPath);
      edge.setAttribute('d', `M ${top} 0 L ${bottom} 1000`);
      shadow.setAttribute('d', `M ${top} 0 L ${bottom} 1000 L ${bottom + curl * 0.42} 1000 L ${top + curl * 0.42} 0 Z`);
    };
    const schedule = () => {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
      else if (frame) { cancelAnimationFrame(frame); frame = 0; }
    });
    observer.observe(track);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('visibilitychange', schedule);
    reduced.addEventListener('change', schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('visibilitychange', schedule);
      reduced.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <div ref={trackRef} className="case-turn-track">
      <div className="case-turn-stage">
        <header className="case-cover-title">
          <span className="case-kicker">Bab 03 / Karya</span>
          <h2>Studi Kasus</h2>
          <p>Proyek web yang saya bangun, beserta teknologi dan proses pengembangannya.</p>
          <span className="case-cover-line" aria-hidden="true" />
        </header>
        <div className="case-cover-graphic" aria-hidden="true"><span>03</span></div>
        <div ref={coverRef} className="case-turn-cover" aria-hidden="true" />
        <svg ref={foldRef} className="case-turn-fold" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="case-paper-back" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#b8a384" />
              <stop offset=".28" stopColor="#f8efd9" />
              <stop offset=".7" stopColor="#e8d9b9" />
              <stop offset="1" stopColor="#8e7659" />
            </linearGradient>
            <linearGradient id="case-fold-shadow" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#211207" stopOpacity=".42" />
              <stop offset="1" stopColor="#211207" stopOpacity="0" />
            </linearGradient>
            <pattern id="case-paper-dots" width="6" height="6" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r=".8" fill="#5d4931" opacity=".22" />
            </pattern>
          </defs>
          <path ref={shadowRef} fill="url(#case-fold-shadow)" />
          <path ref={backRef} fill="url(#case-paper-back)" stroke="#3a291a" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          <path ref={dotsRef} fill="url(#case-paper-dots)" />
          <path ref={edgeRef} fill="none" stroke="#342317" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </div>
  );
}

function CaseCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  return (
    <article id={`case-${project.id}`} className={`case-card${index % 2 ? ' case-card-reverse' : ''}`}>
      <div className="case-art">
        <div className="case-art-bar" aria-hidden="true"><i /><i /><i /><span>{project.title}</span></div>
        <img src={project.imageUrl} alt={`Tampilan website ${project.title}`} width="720" height="405" loading="lazy" decoding="async" />
        <span className="case-art-number" aria-hidden="true">0{index + 1}</span>
      </div>
      <div className="case-copy">
        <span className="case-kicker">Studi Kasus / 0{index + 1}</span>
        <h3>{project.title}</h3>
        <p className="case-subtitle">{project.subtitle}</p>
        <p>{project.summary}</p>
        <ul className="case-tags" aria-label="Teknologi">
          {project.stack.map(tech => <li key={tech}>{tech}</li>)}
        </ul>
        <div className="case-actions">
          <button type="button" onClick={onOpen}>Baca studi kasus <span aria-hidden="true">→</span></button>
          {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer">Live Demo ↗</a>}
          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>}
        </div>
      </div>
    </article>
  );
}

export function ComicCaseStudies() {
  const listRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimer = useRef<number>(0);
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cards = [...list.querySelectorAll<HTMLElement>('.case-card')];
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('case-visible');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12 });
    if (!reduced.matches) {
      list.classList.add('case-reveal-ready');
      cards.forEach(card => observer.observe(card));
    }
    const showAll = () => {
      if (reduced.matches) {
        list.classList.remove('case-reveal-ready');
        observer.disconnect();
      }
    };
    reduced.addEventListener('change', showAll);
    return () => {
      observer.disconnect();
      reduced.removeEventListener('change', showAll);
      list.classList.remove('case-reveal-ready');
    };
  }, []);

  const openProject = (project: Project) => {
    setSelected(project);
    if (dialogRef.current) {
      dialogRef.current.scrollTop = 0;
      dialogRef.current.showModal();
    }
    stopLenisScroll();
  };
  const closeProject = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open || dialog.classList.contains('is-closing')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      dialog.close();
      return;
    }
    const visual = window.getComputedStyle(dialog);
    dialog.style.setProperty('--close-from-opacity', visual.opacity);
    dialog.style.setProperty('--close-from-transform', visual.transform);
    dialog.style.setProperty('--close-from-clip', visual.clipPath === 'none'
      ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' : visual.clipPath);
    dialog.classList.add('is-closing');
    closeTimer.current = window.setTimeout(() => dialog.close(), 560);
  };
  const onClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = 0;
    const dialog = dialogRef.current;
    dialog?.classList.remove('is-closing');
    dialog?.style.removeProperty('--close-from-opacity');
    dialog?.style.removeProperty('--close-from-transform');
    dialog?.style.removeProperty('--close-from-clip');
    setSelected(null);
    startLenisScroll();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      window.clearTimeout(closeTimer.current);
      if (dialog?.open) startLenisScroll();
    };
  }, []);

  return (
    <section className="comic-cases" aria-label="Studi Kasus">
      <CasePageTurn />
      <div id="projects" ref={listRef} className="case-list">
        {projectsData.map((project, index) => (
          <CaseCard key={project.id} project={project} index={index} onOpen={() => openProject(project)} />
        ))}
      </div>
      <dialog
        ref={dialogRef}
        className="case-dialog"
        data-lenis-prevent
        aria-labelledby="case-dialog-title"
        onClose={onClose}
        onCancel={event => { event.preventDefault(); closeProject(); }}
        onAnimationEnd={event => {
          if (event.target === event.currentTarget && event.animationName === 'case-dialog-shut' && event.currentTarget.classList.contains('is-closing')) {
            event.currentTarget.close();
          }
        }}
        onClick={event => { if (event.target === event.currentTarget) closeProject(); }}
      >
        <div className="case-dialog-inner">
          <div className="case-dialog-bar">
            <span><i aria-hidden="true" /> Catatan Studi Kasus</span>
            <button className="case-dialog-close" type="button" onClick={closeProject} aria-label="Tutup studi kasus">
              Tutup <b aria-hidden="true">×</b>
            </button>
          </div>
          {selected && <div className="case-dialog-page">
            <header className="case-dialog-heading">
              <span className="case-kicker">Proyek / 0{projectsData.findIndex(item => item.id === selected.id) + 1}</span>
              <h2 id="case-dialog-title">{selected.title}</h2>
              <p>{selected.subtitle}</p>
            </header>
            <div className="case-dialog-feature">
              <figure className="case-dialog-art">
                <div className="case-art-bar" aria-hidden="true"><i /><i /><i /><span>{selected.title}</span></div>
                <img src={selected.imageUrl} alt={`Tampilan website ${selected.title}`} />
                <figcaption>Panel 01 / Tampilan proyek</figcaption>
              </figure>
              <aside className="case-dialog-note">
                <span className="case-note-label">Catatan proyek</span>
                <p>{selected.description}</p>
                <div className="case-dialog-role"><span>Peran</span><strong>{selected.role}</strong></div>
              </aside>
            </div>
            <div className="case-dialog-metrics">
              {selected.metrics.map(metric => (
                <div key={metric.label}><span>{metric.label}</span><strong>{metric.value}</strong></div>
              ))}
            </div>
            <div className="case-dialog-panels">
              <section className="case-dialog-panel">
                <span className="case-note-label">Panel 02</span>
                <h3>Arsitektur</h3>
                <ul>{selected.architecture.map(item => <li key={item}>{item}</li>)}</ul>
              </section>
              <section className="case-dialog-panel">
                <span className="case-note-label">Panel 03</span>
                <h3>Hasil utama</h3>
                <ul>{selected.highlights.map(item => <li key={item}>{item}</li>)}</ul>
              </section>
            </div>
            <section className="case-dialog-challenge">
              <span className="case-note-label">Catatan akhir</span>
              <h3>Tantangan</h3><p>{selected.challenges}</p>
            </section>
            <ul className="case-tags" aria-label="Teknologi">
              {selected.stack.map(tech => <li key={tech}>{tech}</li>)}
            </ul>
            <div className="case-actions case-dialog-actions">
              {selected.demoUrl && <a href={selected.demoUrl} target="_blank" rel="noreferrer">Live Demo ↗</a>}
              {selected.githubUrl && <a href={selected.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>}
            </div>
          </div>}
        </div>
      </dialog>
    </section>
  );
}
