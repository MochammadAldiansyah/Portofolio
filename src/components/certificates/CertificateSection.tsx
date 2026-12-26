import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, BadgeCheck, Calendar, ExternalLink, Image as ImageIcon, X } from 'lucide-react';
import type { CertificateItem } from '../../types/portfolio';
import { certificateData } from '../../data/portfolioData';
import { stopLenisScroll, startLenisScroll } from '../../hooks/useLenisSmoothScroll';
import { CertificateOceanCanvas } from './CertificateOceanCanvas';

const CertificateThumb: React.FC<{ certificate: CertificateItem }> = ({ certificate }) => {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[#f8fafc] text-center px-4">
        <div className="p-3 rounded-2xl bg-[#e0f2fe] border-2 border-[#0f172a] text-[#0284c7] shadow-[2px_2px_0px_#0f172a]">
          <ImageIcon className="w-6 h-6" />
        </div>
        <div className="text-[11px] font-mono font-bold text-[#64748b]">
          Gambar sertifikat belum ada
        </div>
      </div>
    );
  }

  return (
    <img
      src={certificate.imageUrl}
      alt={certificate.title}
      loading="lazy"
      decoding="async"
      onError={() => setImageError(true)}
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
    />
  );
};

export const CertificateSection: React.FC = () => {
  const [activeCertificate, setActiveCertificate] = useState<CertificateItem | null>(null);
  const [lightboxImageError, setLightboxImageError] = useState(false);

  useEffect(() => {
    if (!activeCertificate) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCertificate(null);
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
      className="relative z-20 -mt-1 w-full bg-[#02587a] select-none py-24 sm:py-28 overflow-hidden text-[#0f172a]"
    >
      <CertificateOceanCanvas />

      {/* floating rosette */}
      <motion.div
        animate={{ rotate: [-6, 6, -6], y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
        className="absolute top-20 right-6 sm:right-24 z-10 pointer-events-none opacity-95"
      >
        <svg width="58" height="58" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-xl">
          <path d="M22 36 L15 58 L27 51 L32 60 L37 51 L49 58 L42 36 Z" fill="#fb7185" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="32" cy="26" r="18" fill="#fde047" stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="32" cy="26" r="10" fill="#fffdf5" stroke="#0f172a" strokeWidth="2" />
          <path d="M27 26 L30.5 29.5 L37 22.5" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-12 space-y-8 sm:space-y-12">
        {/* header dock */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="p-4 sm:p-8 rounded-2xl sm:rounded-[32px] bg-[#fffdf5] border-2 sm:border-3 border-[#0f172a] shadow-[4px_4px_0px_#0f172a] sm:shadow-[6px_6px_0px_#0f172a] space-y-2.5 sm:space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-xl bg-[#fde047] text-[#0f172a] text-xs font-mono font-black border-2 border-[#0f172a] shadow-[2px_2px_0px_#0f172a] sm:shadow-[3px_3px_0px_#0f172a] w-fit">
              <Award className="w-3.5 h-3.5" />
              <span>SERTIFIKAT</span>
            </div>

            <div className="flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-xl bg-[#fff9d4] border-2 border-[#0f172a] text-[10px] sm:text-xs font-mono font-black text-[#0f172a] shadow-[1.5px_1.5px_0px_#0f172a] sm:shadow-[2px_2px_0px_#0f172a]">
              <BadgeCheck className="w-3.5 h-3.5 text-[#16a34a]" />
              <span>{certificateData.length} Sertifikat Terverifikasi</span>
            </div>
          </div>

          <div className="space-y-1 sm:space-y-1.5">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#0f172a] tracking-tight leading-[1.08]">
              Sertifikat &amp; Pencapaian
            </h2>
            <p className="text-xs sm:text-base font-medium text-[#475569] max-w-2xl leading-relaxed">
              Kumpulan sertifikat pelatihan, kompetensi, dan pencapaian teknis yang mendukung keahlian pengembangan perangkat lunak.
            </p>
          </div>
        </motion.div>

        {/* certificate gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {certificateData.map((certificate, idx) => (
            <motion.button
              key={certificate.id}
              type="button"
              onClick={() => {
                setLightboxImageError(false);
                setActiveCertificate(certificate);
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.5,
                delay: idx * 0.1,
                type: 'spring',
                stiffness: 240,
                damping: 22
              }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="group text-left rounded-2xl sm:rounded-[28px] bg-[#fffdf5] border-2 sm:border-3 border-[#0f172a] shadow-[4px_4px_0px_#0f172a] sm:shadow-[6px_6px_0px_#0f172a] hover:shadow-[3px_3px_0px_#0f172a] hover:translate-x-1 hover:translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer"
            >
              {/* certificate preview */}
              <div className="relative w-full aspect-[4/3] bg-[#f8fafc] border-b-2 sm:border-b-3 border-[#0f172a] overflow-hidden">
                <CertificateThumb certificate={certificate} />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-lg bg-[#fde047] text-[#0f172a] text-[10px] sm:text-xs font-mono font-black border-2 border-[#0f172a] shadow-[2px_2px_0px_#0f172a]">
                  {certificate.year}
                </span>
              </div>

              {/* certificate meta */}
              <div className="p-4 sm:p-5 space-y-2.5 sm:space-y-3">
                <div>
                  <h3 className="text-base sm:text-lg font-black text-[#0f172a] tracking-tight leading-tight group-hover:text-[#0284c7] transition-colors">
                    {certificate.title}
                  </h3>
                  <div className="text-[11px] sm:text-xs font-mono font-bold text-[#0284c7] mt-1">
                    {certificate.issuer}
                  </div>
                </div>

                {certificate.skills && certificate.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {certificate.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[10px] sm:text-xs font-mono font-bold px-2 py-0.5 rounded-lg bg-[#fff9d4] text-[#0f172a] border border-[#0f172a]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-1.5 pt-2.5 sm:pt-3 border-t-2 border-[#0f172a]/10 text-[10px] sm:text-xs font-mono font-bold text-[#64748b]">
                  <Calendar className="w-3.5 h-3.5 text-[#0284c7]" />
                  <span>Klik untuk lihat sertifikat</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* certificate lightbox */}
      <AnimatePresence>
        {activeCertificate && (
          <div
            data-lenis-prevent="true"
            data-lenis-prevent-wheel="true"
            data-lenis-prevent-touch="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCertificate(null)}
              className="fixed inset-0 bg-[#0f172a]/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-3xl bg-[#fffdf5] rounded-2xl sm:rounded-[32px] border-2 sm:border-4 border-[#0f172a] shadow-[6px_6px_0px_#0f172a] sm:shadow-[12px_12px_0px_#0f172a] p-4 sm:p-6 space-y-4 my-4 sm:my-8 z-10 max-h-[92vh] overflow-y-auto"
              data-lenis-prevent="true"
            >
              <div className="flex items-start justify-between gap-3 border-b-2 border-[#0f172a]/20 pb-3 sm:pb-4">
                <div>
                  <span className="inline-block text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider text-[#0f172a] bg-[#fde047] px-2.5 py-0.5 sm:py-1 rounded-lg border-2 border-[#0f172a]">
                    SERTIFIKAT {activeCertificate.year}
                  </span>
                  <h3 className="text-lg sm:text-2xl font-black text-[#0f172a] tracking-tight mt-2">
                    {activeCertificate.title}
                  </h3>
                  <div className="text-xs sm:text-sm font-mono font-bold text-[#0284c7] mt-1">
                    {activeCertificate.issuer}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveCertificate(null)}
                  aria-label="Tutup sertifikat"
                  className="p-2 rounded-xl bg-[#fff9d4] hover:bg-[#fde047] border-2 border-[#0f172a] shadow-[2px_2px_0px_#0f172a] transition-all cursor-pointer shrink-0 active:scale-95"
                >
                  <X className="w-4 h-4 text-[#0f172a]" />
                </button>
              </div>

              <div className="rounded-2xl sm:rounded-[24px] bg-[#f8fafc] border-2 border-[#0f172a] shadow-[3px_3px_0px_#0f172a] overflow-hidden">
                {lightboxImageError ? (
                  <div className="p-10 text-center space-y-2">
                    <div className="text-sm font-black text-[#0f172a]">{activeCertificate.title}</div>
                    <p className="text-xs font-mono font-bold text-[#64748b]">
                      Gambar belum tersedia di {activeCertificate.imageUrl}
                    </p>
                  </div>
                ) : (
                  <img
                    src={activeCertificate.imageUrl}
                    alt={activeCertificate.title}
                    onError={() => setLightboxImageError(true)}
                    className="w-full h-auto object-contain"
                  />
                )}
              </div>

              {activeCertificate.skills && activeCertificate.skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {activeCertificate.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] sm:text-xs font-mono font-bold px-2.5 py-1 rounded-xl bg-[#fff9d4] text-[#0f172a] border-2 border-[#0f172a]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              {activeCertificate.credentialUrl && (
                <a
                  href={activeCertificate.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-mono font-bold border-2 border-[#0f172a] shadow-[2px_2px_0px_#0f172a] transition-all hover:-translate-y-0.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Verifikasi Kredensial</span>
                </a>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
