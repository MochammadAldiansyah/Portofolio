import { lazy, Suspense, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Box, X } from 'lucide-react';
import type { ContributionDay } from '../../hooks/useGithubContributions';
import { startLenisScroll, stopLenisScroll } from '../../hooks/useLenisSmoothScroll';

const ContributionSkyline = lazy(() => import('../ui/contribution-skyline'));

interface GithubSkylineModalProps {
  contributions: ContributionDay[];
  username: string;
  period: string;
  onClose: () => void;
}

export const GithubSkylineModal = ({ contributions, username, period, onClose }: GithubSkylineModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const range = useMemo(() => {
    const dates = contributions.map((day) => day.date).sort();
    return { start: dates[0], end: dates[dates.length - 1] };
  }, [contributions]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialog.showModal();
    stopLenisScroll();
    return () => {
      if (dialog.open) dialog.close();
      startLenisScroll();
      previousFocus?.focus();
    };
  }, []);

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-labelledby="github-skyline-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      data-lenis-prevent="true"
      data-lenis-prevent-wheel="true"
      data-lenis-prevent-touch="true"
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%_-_1.5rem)] max-w-[1100px] overflow-y-auto rounded-[24px] border-2 border-[#0f172a] bg-[#fffdf5] p-0 text-[#0f172a] shadow-[5px_5px_0px_#0f172a] backdrop:bg-[#0f172a]/75 backdrop:backdrop-blur-sm sm:max-h-[92dvh] sm:rounded-[32px] sm:border-4 sm:shadow-[10px_10px_0px_#0f172a]"
    >
      <div className="p-4 sm:p-7">
        <div className="mb-4 flex items-start justify-between gap-3 border-b-2 border-[#0f172a]/20 pb-4 sm:mb-6">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#0f172a] bg-[#fde047] px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-wider sm:text-xs">
              <Box className="h-3.5 w-3.5" /> Kontribusi 3D
            </span>
            <h3 id="github-skyline-title" className="mt-2 text-xl font-black tracking-tight sm:text-3xl">Grafik GitHub 3D</h3>
            <p className="mt-1 break-words font-mono text-xs font-bold text-[#475569] sm:text-sm">@{username} · {period}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup grafik 3D"
            className="shrink-0 rounded-xl border-2 border-[#0f172a] bg-[#fde047] p-2.5 text-[#0f172a] shadow-[3px_3px_0px_#0f172a] transition-colors hover:bg-[#facc15] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0284c7]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <Suspense fallback={null}>
        <ContributionSkyline
          data={contributions}
          startDate={range.start}
          endDate={range.end}
          locale="id-ID"
          unit="kontribusi"
          unitPlural="kontribusi"
          title="Peta kontribusi"
          palette="github"
          className="[--color-background:#fffdf5] [--color-foreground:#0f172a] [--color-border:#e8dbc0] [--color-muted-foreground:#64748b]"
        />
        </Suspense>
      </div>
    </dialog>,
    document.body,
  );
};
