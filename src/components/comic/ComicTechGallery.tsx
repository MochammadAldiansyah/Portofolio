import { useEffect, useRef, useState } from 'react';
import { ComicTechIllustration } from './ComicTechIllustration';
import { ComicTechIntro } from './ComicTechIntro';
import {
  SiJavascript, SiTailwindcss, SiLaravel, SiPhp, SiVuedotjs, SiNodedotjs, SiMysql,
} from '@icons-pack/react-simple-icons';
import { projectsData, techStackData } from '../../data/portfolioData';
import { startLenisScroll, stopLenisScroll } from '../../hooks/useLenisSmoothScroll';
import type { TechItem, TechLayer } from '../../types/portfolio';
import './comic-tech-gallery.css';

const icons: Record<string, typeof SiJavascript> = {
  javascript: SiJavascript, tailwindcss: SiTailwindcss, laravel: SiLaravel,
  php: SiPhp, vuedotjs: SiVuedotjs, nodejs: SiNodedotjs, mysql: SiMysql,
};
const layers: { id: TechLayer; title: string; caption: string; description: string }[] = [
  { id: 'client', title: 'Frontend & Web', caption: 'Antarmuka', description: 'Bagian yang berhadapan langsung dengan pengguna. Komponen, tampilan, dan interaksi dirangkai di sini.' },
  { id: 'backend', title: 'Backend', caption: 'Server & API', description: 'Di balik antarmuka, server menangani logika aplikasi, autentikasi, dan pertukaran data melalui API.' },
  { id: 'database', title: 'Database', caption: 'Penyimpanan data', description: 'Data disusun dalam relasi, ditelusuri lewat query, dan dikelola melalui pemetaan objek.' },
];

function TechMark({ tech }: { tech: TechItem }) {
  const Icon = icons[tech.iconKey];
  if (tech.name === 'Blade') return <span className="gallery-monogram" aria-hidden="true">&lt;/&gt;</span>;
  if (tech.name === 'Eloquent ORM') return <span className="gallery-monogram gallery-orm" aria-hidden="true">ORM</span>;
  return Icon ? <Icon size={62} aria-hidden="true" /> : <span className="gallery-monogram" aria-hidden="true">{tech.name.slice(0, 2)}</span>;
}

export function ComicTechGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimer = useRef(0);
  const [selected, setSelected] = useState<TechItem | null>(null);

  useEffect(() => {
    const section = sectionRef.current, dialog = dialogRef.current;
    if (!section) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const panels = [...section.querySelectorAll<HTMLElement>('.tech-panel')];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('tech-panel-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    const sync = () => {
      if (reduced.matches) {
        section.classList.remove('tech-panel-motion');
        observer.disconnect();
      } else {
        section.classList.add('tech-panel-motion');
        panels.forEach(panel => observer.observe(panel));
      }
    };
    sync();
    reduced.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener('change', sync);
      section.classList.remove('tech-panel-motion');
      window.clearTimeout(closeTimer.current);
      if (dialog?.open) startLenisScroll();
    };
  }, []);

  const open = (tech: TechItem) => {
    setSelected(tech);
    if (dialogRef.current) {
      dialogRef.current.scrollTop = 0;
      dialogRef.current.showModal();
      stopLenisScroll();
    }
  };
  const close = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open || dialog.classList.contains('is-closing')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { dialog.close(); return; }
    const visual = getComputedStyle(dialog);
    dialog.style.setProperty('--close-from-opacity', visual.opacity);
    dialog.style.setProperty('--close-from-transform', visual.transform);
    dialog.style.setProperty('--close-from-clip', visual.clipPath === 'none' ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' : visual.clipPath);
    dialog.classList.add('is-closing');
    closeTimer.current = window.setTimeout(() => dialog.close(), 560);
  };
  const onClose = () => {
    window.clearTimeout(closeTimer.current);
    const dialog = dialogRef.current;
    dialog?.classList.remove('is-closing');
    for (const prop of ['--close-from-opacity', '--close-from-transform', '--close-from-clip']) dialog?.style.removeProperty(prop);
    setSelected(null);
    startLenisScroll();
  };
  const related = selected?.projectLinks?.map(id => projectsData.find(project => project.id === id)).filter(project => !!project) ?? [];

  return (
    <section ref={sectionRef} id="stack" className="tech-gallery" aria-labelledby="tech-gallery-title">
      <ComicTechIntro />
      <div className="tech-archive">
        <div className="tech-panels">
          {layers.map((layer, index) => (
            <article className={`tech-panel tech-panel-${layer.id}`} key={layer.id}>
              <div className="tech-panel-art">
                <span className="tech-panel-number" aria-hidden="true">0{index + 1}</span>
                <ComicTechIllustration layer={layer.id} />
                <span className="tech-art-corner" aria-hidden="true" />
              </div>
              <div className="tech-panel-copy">
                <div className="tech-panel-caption"><span>Panel 0{index + 1}</span><i aria-hidden="true" />{layer.caption}</div>
                <h3>{layer.title}</h3>
                <p>{layer.description}</p>
                <div className="tech-panel-tools" aria-label={`Teknologi ${layer.title}`}>
                  {techStackData.filter(tech => tech.layer === layer.id).map(tech => (
                    <button className="tech-tool" type="button" key={tech.name} onClick={() => open(tech)} aria-label={`Lihat detail ${tech.name}`}>
                      <span className="tech-tool-mark"><TechMark tech={tech} /></span>
                      <span>{tech.name}</span><b aria-hidden="true">↗</b>
                    </button>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="tech-archive-end" aria-hidden="true">
          <span>{techStackData.length} teknologi</span><i /><span>Akhir bab 04</span>
        </div>
      </div>
      <dialog
        ref={dialogRef} className="case-dialog gallery-dialog" data-lenis-prevent
        aria-labelledby="gallery-dialog-title" onClose={onClose}
        onCancel={event => { event.preventDefault(); close(); }}
        onClick={event => { if (event.target === event.currentTarget) close(); }}
        onAnimationEnd={event => {
          if (event.target === event.currentTarget && event.animationName === 'case-dialog-shut') event.currentTarget.close();
        }}
      >
        <div className="case-dialog-inner">
          <div className="case-dialog-bar">
            <span><i aria-hidden="true" /> Catatan teknologi</span>
            <button className="case-dialog-close" type="button" onClick={close} aria-label="Tutup detail teknologi">Tutup <b aria-hidden="true">×</b></button>
          </div>
          {selected && <div className="case-dialog-page gallery-dialog-page">
            <div className="gallery-dialog-mark"><TechMark tech={selected} /></div>
            <div className="case-dialog-heading">
              <span className="case-kicker">{layers.find(layer => layer.id === selected.layer)?.title}</span>
              <h2 id="gallery-dialog-title">{selected.name}</h2>
              <p>{selected.roleTag}</p>
            </div>
            <p>{selected.usageContext}</p>
            {related.length > 0 && <div className="gallery-related">
              <h3>Dipakai di proyek</h3>
              <div className="case-actions">
                {related.map(project => <a key={project.id} href={`#case-${project.id}`} onClick={() => dialogRef.current?.close()}>{project.title} ↗</a>)}
              </div>
            </div>}
          </div>}
        </div>
      </dialog>
    </section>
  );
}
