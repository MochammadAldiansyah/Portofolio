import { useEffect, useRef, useState } from 'react';
import { certificateData } from '../../data/portfolioData';
import { startLenisScroll, stopLenisScroll } from '../../hooks/useLenisSmoothScroll';
import './comic-certificates.css';

function ArchiveSeal() {
  const points = Array.from({ length: 48 }, (_, index) => {
    const angle = index * Math.PI / 24 - Math.PI / 2;
    const radius = index % 2 ? 47 : 52;
    return `${56 + Math.cos(angle) * radius},${56 + Math.sin(angle) * radius}`;
  }).join(' ');
  return (
    <svg className="cert-seal" viewBox="0 0 112 112" aria-hidden="true">
      <polygon points={points} fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="56" cy="56" r="41" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="56" cy="56" r="36" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
      <path d="M38 53 l10 10 26-28" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="56" y="78" textAnchor="middle" fill="currentColor" fontSize="10" letterSpacing="2" fontFamily="monospace">ARSIP</text>
    </svg>
  );
}

export function ComicCertificates() {
  const section = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const timer = useRef<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const current = certificateData[selected ?? 0];

  useEffect(() => {
    const root = section.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('cert-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    root.querySelectorAll('.cert-reveal').forEach(element => observer.observe(element));
    root.classList.add('cert-motion');
    return () => {
      observer.disconnect();
      root.classList.remove('cert-motion');
    };
  }, []);

  useEffect(() => {
    const modal = dialog.current;
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
      if (modal?.open) startLenisScroll();
    };
  }, []);

  const show = (index: number) => {
    if (!dialog.current || dialog.current.open) return;
    setSelected(index);
    dialog.current.showModal();
    stopLenisScroll();
  };

  const close = () => {
    const modal = dialog.current;
    if (!modal?.open || modal.classList.contains('cert-closing')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      modal.close();
      return;
    }
    modal.classList.add('cert-closing');
    timer.current = window.setTimeout(() => modal.close(), 300);
  };

  const onClose = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
    dialog.current?.classList.remove('cert-closing');
    setSelected(null);
    startLenisScroll();
  };

  return (
    <section id="certificates" ref={section} className="comic-certificates" aria-labelledby="cert-title">
      <div className="cert-inner">
        <header className="cert-header cert-reveal">
          <div className="cert-header-copy">
            <span className="cert-kicker">Koleksi / Arsip pencapaian</span>
            <h2 id="cert-title">Sertifikat</h2>
            <p>Catatan pencapaian dan partisipasi dalam perjalanan pengembangan.</p>
          </div>
          <ArchiveSeal />
        </header>
        <div className="cert-rule" aria-hidden="true"><span>DAFTAR LEMBAR</span><span>{String(certificateData.length).padStart(2, '0')} ARSIP</span></div>
        <div className="cert-grid">
          {certificateData.map((certificate, index) => (
            <article key={certificate.id} className={`cert-panel cert-reveal cert-panel-${index % 4}`}>
              <div className="cert-panel-bar" aria-hidden="true">
                <span>FIG. {String(index + 1).padStart(2, '0')}</span><span>{certificate.year}</span>
              </div>
              <button type="button" className="cert-image-button" onClick={() => show(index)} aria-label={`Buka sertifikat ${certificate.title}`}>
                <img src={certificate.imageUrl} alt={certificate.title} width="1600" height="1132" loading="lazy" decoding="async" />
                <span className="cert-expand" aria-hidden="true">↗</span>
              </button>
              <div className="cert-caption">
                <span className="cert-issuer">{certificate.issuer}</span>
                <h3>{certificate.title}</h3>
              </div>
            </article>
          ))}
        </div>
        <div className="cert-end" aria-hidden="true"><span />Akhir arsip<span /></div>
      </div>
      <dialog
        ref={dialog} className="cert-dialog" aria-labelledby="cert-dialog-title" data-lenis-prevent
        onCancel={event => { event.preventDefault(); close(); }} onClose={onClose}
        onClick={event => { if (event.target === event.currentTarget) close(); }}
      >
        <div className="cert-dialog-content">
          <div className="cert-dialog-header">
            <div><span className="cert-issuer">{current.issuer} · {current.year}</span><h3 id="cert-dialog-title">{current.title}</h3></div>
            <button type="button" className="cert-dialog-close" onClick={close} aria-label="Tutup sertifikat" autoFocus>×</button>
          </div>
          <img className="cert-full-image" src={current.imageUrl} alt={current.title} />
          <div className="cert-dialog-actions">
            <button type="button" onClick={() => setSelected(index => ((index ?? 0) + certificateData.length - 1) % certificateData.length)} aria-label="Sertifikat sebelumnya">←</button>
            <span>{String((selected ?? 0) + 1).padStart(2, '0')} / {String(certificateData.length).padStart(2, '0')}</span>
            <button type="button" onClick={() => setSelected(index => ((index ?? 0) + 1) % certificateData.length)} aria-label="Sertifikat berikutnya">→</button>
            <a href={current.imageUrl} target="_blank" rel="noreferrer">Buka gambar asli ↗</a>
          </div>
        </div>
      </dialog>
    </section>
  );
}
