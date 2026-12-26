import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { createPortal } from 'react-dom';
import { Award, BadgeCheck, ExternalLink, Image as ImageIcon, X } from 'lucide-react';
import type { CertificateItem } from '../../types/portfolio';
import { certificateData } from '../../data/portfolioData';
import { stopLenisScroll, startLenisScroll } from '../../hooks/useLenisSmoothScroll';
import { CertificateOceanCanvas } from './CertificateOceanCanvas';
import { AdmitOneTicket } from '../ui/admit-one-ticket';

const CertificateThumb: React.FC<{ certificate: CertificateItem }> = ({ certificate }) => {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return (
      <div className="flex min-h-48 flex-col items-center justify-center gap-2 bg-[#f8fafc] px-4 text-center">
        <ImageIcon className="h-7 w-7 text-[#0284c7]" />
        <div className="text-xs font-mono font-bold text-[#64748b]">Gambar sertifikat belum tersedia</div>
      </div>
    );
  }

  return (
    <img
      src={certificate.imageUrl}
      alt={certificate.title}
      onError={() => setImageError(true)}
      className="mx-auto block h-auto max-h-[min(68dvh,720px)] w-full object-contain"
    />
  );
};

export const CertificateSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [scrollDistance, setScrollDistance] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(() => window.innerHeight);
  const [sidePadding, setSidePadding] = useState(16);
  const [activeCertificate, setActiveCertificate] = useState<CertificateItem | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const railX = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance]);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const cardWidth = Math.min(window.innerWidth * 0.92, 660);
      setViewportHeight(window.innerHeight);
      setSidePadding(Math.max(16, (window.innerWidth - cardWidth) / 2));
      setScrollDistance(Math.max(0, Math.ceil(track.getBoundingClientRect().width - viewport.clientWidth)));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    window.addEventListener('resize', measure);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [certificateData.length]);

  useEffect(() => {
    if (!activeCertificate) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveCertificate(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    stopLenisScroll();
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      startLenisScroll();
    };
  }, [activeCertificate]);

  return (
    <section
      id="certificates"
      ref={sectionRef}
      style={{ height: `${viewportHeight + scrollDistance}px` }}
      className="relative z-20 w-full bg-[#02587a] text-[#0f172a]"
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden" style={{ height: viewportHeight }}>
        <CertificateOceanCanvas />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-24 sm:px-12 sm:pt-28">
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-2 rounded-xl border-2 border-[#0f172a] bg-[#fde047] px-3 py-1.5 text-xs font-mono font-black shadow-[3px_3px_0px_#0f172a]">
              <Award className="h-3.5 w-3.5" />
              <span>SERTIFIKAT</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl border-2 border-[#0f172a] bg-[#fff9d4] px-3 py-1 text-[10px] font-mono font-black shadow-[2px_2px_0px_#0f172a] sm:text-xs">
              <BadgeCheck className="h-3.5 w-3.5 text-[#16a34a]" />
              <span>{certificateData.length} Sertifikat</span>
            </div>
          </div>

          <h2 className="mt-4 text-2xl font-black tracking-tight text-[#fffdf5] sm:text-4xl lg:text-5xl">
            Sertifikat &amp; Pencapaian
          </h2>
          <p className="mt-2 max-w-2xl text-xs font-medium leading-relaxed text-[#d9f3ff] sm:text-base">
            Terus scroll untuk melihat semua sertifikat.
          </p>

          <div className="mt-5 h-1.5 overflow-hidden rounded-full border border-[#fffdf5]/35 bg-[#0f172a]/25">
            <motion.div className="h-full rounded-full bg-[#fde047]" style={{ width: progressWidth }} />
          </div>
        </div>

        <div ref={viewportRef} className="relative z-10 flex min-h-0 flex-1 items-center overflow-hidden py-4">
          <motion.div
            ref={trackRef}
            style={{ x: railX, paddingInline: sidePadding }}
            className="flex w-max items-center gap-6 sm:gap-10"
          >
            {certificateData.map((certificate) => (
              <div key={certificate.id} className="flex w-[min(92vw,660px)] shrink-0 flex-col items-center gap-3">
                <AdmitOneTicket
                  imageUrl={certificate.imageUrl}
                  name={certificate.title}
                  onClick={() => setActiveCertificate(certificate)}
                />
                <div className="w-full text-center text-[#fffdf5]">
                  <h3 className="truncate text-sm font-black sm:text-base">{certificate.title}</h3>
                  <p className="mt-1 truncate text-[10px] font-mono font-bold text-[#d9f3ff] sm:text-xs">
                    {certificate.issuer} · {certificate.year}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="relative z-10 mx-auto mb-5 flex w-full max-w-6xl items-center justify-between px-4 text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-[#fffdf5]/85 sm:px-12 sm:text-xs">
          <span>Scroll untuk lanjut</span>
          <span aria-hidden="true">Geser kartu →</span>
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {activeCertificate && (
            <div
              data-lenis-prevent="true"
              data-lenis-prevent-wheel="true"
              data-lenis-prevent-touch="true"
              className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto p-2 sm:p-6"
            >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCertificate(null)}
              className="fixed inset-0 bg-[#0f172a]/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative z-10 my-auto flex max-h-[calc(100dvh-1rem)] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border-2 border-[#0f172a] bg-[#fffdf5] p-3 shadow-[6px_6px_0px_#0f172a] sm:max-h-[calc(100dvh-3rem)] sm:rounded-[32px] sm:border-4 sm:p-6 sm:shadow-[12px_12px_0px_#0f172a]"
              data-lenis-prevent="true"
            >
              <div className="flex shrink-0 items-start justify-between gap-3 border-b-2 border-[#0f172a]/20 pb-3 sm:gap-6 sm:pb-4">
                <div className="min-w-0">
                  <span className="inline-block rounded-lg border-2 border-[#0f172a] bg-[#fde047] px-2.5 py-1 text-[10px] text-black font-mono font-black uppercase tracking-wider sm:text-xs">
                    Sertifikat {activeCertificate.year}
                  </span>
                  <h3 className="mt-2 break-words text-lg font-black tracking-tight sm:text-2xl">{activeCertificate.title}</h3>
                  <div className="mt-1 text-xs font-mono font-bold text-[#0284c7] sm:text-sm">{activeCertificate.issuer}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCertificate(null)}
                  aria-label="Tutup sertifikat"
                  className="shrink-0 rounded-xl border-2 border-[#0f172a] bg-[#fde047] p-2.5 text-[#0f172a] shadow-[3px_3px_0px_#0f172a] transition-all hover:bg-[#facc15] active:translate-y-0.5 active:shadow-[1px_1px_0px_#0f172a]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 shrink-0 overflow-hidden rounded-xl border-2 border-[#0f172a] bg-[#f8fafc] shadow-[3px_3px_0px_#0f172a] sm:mt-4 sm:rounded-2xl">
                <CertificateThumb certificate={activeCertificate} />
              </div>

            

              {activeCertificate.credentialUrl && (
                <a
                  href={activeCertificate.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0f172a] bg-[#0284c7] px-4 py-2 text-xs font-mono font-bold text-white shadow-[2px_2px_0px_#0f172a] transition-all hover:-translate-y-0.5 hover:bg-[#0369a1]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Verifikasi Kredensial
                </a>
              )}
            </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  );
};
