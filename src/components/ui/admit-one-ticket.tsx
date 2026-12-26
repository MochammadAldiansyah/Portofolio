import { useState, type PointerEvent } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface AdmitOneTicketProps {
  imageUrl: string;
  name: string;
  onClick?: () => void;
}

export function AdmitOneTicket({ imageUrl, name, onClick }: AdmitOneTicketProps) {
  const [imageError, setImageError] = useState(false);
  const [aspectRatio, setAspectRatio] = useState<number | null>(null);
  const targetRotateX = useMotionValue(0);
  const targetRotateY = useMotionValue(0);
  const rotateX = useSpring(targetRotateX, { stiffness: 180, damping: 22, mass: 0.5 });
  const rotateY = useSpring(targetRotateY, { stiffness: 180, damping: 22, mass: 0.5 });

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    targetRotateX.set(-y * 9);
    targetRotateY.set(x * 9);
  };

  const resetTilt = () => {
    targetRotateX.set(0);
    targetRotateY.set(0);
  };

  return (
    <motion.button
      type="button"
      aria-label={`Buka gambar sertifikat ${name} ukuran penuh`}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onBlur={resetTilt}
      transition={{ type: 'spring', stiffness: 240, damping: 24 }}
      style={{ rotateX, rotateY, transformPerspective: 1100, aspectRatio: aspectRatio ?? '1600 / 1132' }}
      className="relative block w-[min(92vw,660px)] shrink-0 overflow-hidden rounded-[clamp(18px,3vw,30px)] text-left outline-none focus-visible:ring-4 focus-visible:ring-[#fff9d4] focus-visible:ring-offset-4 focus-visible:ring-offset-[#02587a]"
    >
      {imageError ? (
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 overflow-hidden rounded-[inherit] border-2 border-[#0f172a]/35 bg-[#fffdf5] px-5 text-center shadow-[0_16px_36px_rgba(15,23,42,0.2)]">
          <span className="text-sm font-black text-[#0f172a]">{name}</span>
          <span className="text-xs font-mono font-bold text-[#64748b]">Gambar sertifikat belum tersedia</span>
        </span>
      ) : (
        <img
          src={imageUrl}
          alt={name}
          loading="lazy"
          decoding="async"
          onLoad={(event) => {
            const image = event.currentTarget;
            if (image.naturalWidth && image.naturalHeight) setAspectRatio(image.naturalWidth / image.naturalHeight);
          }}
          onError={() => setImageError(true)}
          className="absolute inset-0 h-full w-full rounded-[inherit] border-2 border-[#0f172a]/35 bg-[#fffdf5] object-contain shadow-[0_16px_36px_rgba(15,23,42,0.2)]"
        />
      )}
    </motion.button>
  );
}

export default AdmitOneTicket;
