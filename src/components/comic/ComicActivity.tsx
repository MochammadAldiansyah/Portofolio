import { lazy, Suspense, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { profileData } from '../../data/portfolioData';
import { useGithubContributions, type ContributionDay } from '../../hooks/useGithubContributions';
import { startLenisScroll, stopLenisScroll } from '../../hooks/useLenisSmoothScroll';
import { ComicActivityIntro } from './ComicActivityIntro';
import './comic-activity.css';

const ContributionSkyline = lazy(() => import('../ui/contribution-skyline'));
const githubPalette = ['#9be9a8', '#40c463', '#30a14e', '#216e39'];
const DAY = 86400000;
const dateValue = (date: string) => Date.parse(date + 'T00:00:00Z');
const dateLabel = (date: string) => new Intl.DateTimeFormat('id-ID', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
}).format(dateValue(date));
const monthLabel = (date: string) => new Intl.DateTimeFormat('id-ID', {
  month: 'short', timeZone: 'UTC',
}).format(dateValue(date));

function InkHeatmap({ days }: { days: ContributionDay[] }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(days.length - 1);
  const layout = useMemo(() => {
    const first = dateValue(days[0].date);
    const sunday = first - new Date(first).getUTCDay() * DAY;
    const cells = days.map(day => {
      const time = dateValue(day.date);
      return { day, col: Math.floor((time - sunday) / (DAY * 7)) + 1, row: new Date(time).getUTCDay() + 1 };
    });
    const months: { col: number; label: string }[] = [];
    cells.forEach(({ day, col }) => {
      const label = monthLabel(day.date);
      const last = months[months.length - 1];
      if (!last || (last.label !== label && col - last.col >= 3)) months.push({ col, label });
    });
    return { cells, weeks: cells[cells.length - 1].col, months };
  }, [days]);

  useEffect(() => {
    const scroll = scrollRef.current;
    if (scroll) scroll.scrollLeft = scroll.scrollWidth;
  }, [layout]);

  const move = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const offsets: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
    if (!(event.key in offsets)) return;
    event.preventDefault();
    const next = Math.max(0, Math.min(days.length - 1, index + offsets[event.key]));
    setSelected(next);
    const button = gridRef.current?.querySelector<HTMLButtonElement>(`[data-day-index="${next}"]`);
    button?.focus({ preventScroll: true });
    if (button && scrollRef.current) {
      const bounds = button.getBoundingClientRect(), viewport = scrollRef.current.getBoundingClientRect();
      if (bounds.left < viewport.left) scrollRef.current.scrollLeft -= viewport.left - bounds.left + 8;
      if (bounds.right > viewport.right) scrollRef.current.scrollLeft += bounds.right - viewport.right + 8;
    }
  };
  const current = days[selected];
  return (
    <div className="activity-heatmap">
      <div className="activity-grid-scroll" ref={scrollRef} data-lenis-prevent>
        <div className="activity-grid-wrap" style={{ '--weeks': layout.weeks } as CSSProperties}>
          <div className="activity-months" aria-hidden="true">
            {layout.months.map(({ col, label }) => <span key={col} style={{ gridColumn: col }}>{label}</span>)}
          </div>
          <div className="activity-grid" ref={gridRef} role="group" aria-label="Kontribusi harian, gunakan tombol panah untuk berpindah">
            {layout.cells.map(({ day, col, row }, index) => (
              <button key={day.date} type="button" className={`activity-cell level-${day.level}`}
                style={{ gridColumn: col, gridRow: row }} data-day-index={index}
                tabIndex={index === selected ? 0 : -1} aria-pressed={index === selected}
                aria-label={`${dateLabel(day.date)}, ${day.count} kontribusi`}
                title={`${dateLabel(day.date)} · ${day.count} kontribusi`}
                onFocus={() => setSelected(index)} onClick={() => setSelected(index)}
                onKeyDown={event => move(event, index)} />
            ))}
          </div>
        </div>
      </div>
      <div className="activity-grid-footer">
        <span aria-live="polite">{dateLabel(current.date)} · {current.count} kontribusi</span>
        <span className="activity-legend" aria-label="Intensitas dari sedikit ke banyak">
          Sedikit <i className="level-0" /><i className="level-1" /><i className="level-2" /><i className="level-3" /><i className="level-4" /> Banyak
        </span>
      </div>
    </div>
  );
}

function ActivityRecords() {
  const githubUrl = profileData.contact.github;
  const username = githubUrl.split('/').filter(Boolean).pop() || 'MochammadAldiansyah';
  const { data, loading, error, selectedYear, setSelectedYear, stats, retry } = useGithubContributions(username);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [skylineOpen, setSkylineOpen] = useState(false);
  const days = useMemo(() => [...(data?.contributions ?? [])].sort((a, b) => a.date.localeCompare(b.date)), [data]);
  const openSkyline = () => {
    if (!dialogRef.current || !days.length || loading || error) return;
    setSkylineOpen(true);
    dialogRef.current.showModal();
    stopLenisScroll();
  };
  const closeSkyline = () => dialogRef.current?.close();
  const onClose = () => { setSkylineOpen(false); startLenisScroll(); };
  useEffect(() => {
    const dialog = dialogRef.current;
    return () => { if (dialog?.open) startLenisScroll(); };
  }, []);

  return (
    <div className="activity-records">
      <div className="activity-record-heading">
        <div><span className="case-kicker">Lembar kontribusi</span><h3>Jejak kode</h3></div>
        <a className="activity-link" href={githubUrl} target="_blank" rel="noreferrer">@{username} ↗</a>
      </div>
      <div className="activity-years" role="group" aria-label="Periode kontribusi">
        {stats.availableYears.map(year => <button key={year} type="button" aria-pressed={selectedYear === year}
          onClick={() => setSelectedYear(year)}>{year === 'lastYear' ? '1 tahun terakhir' : year}</button>)}
      </div>
      {loading ? <p className="activity-status" role="status">Memuat kontribusi GitHub…</p> :
        error ? <div className="activity-status" role="alert">
          <p>Data GitHub belum bisa dimuat.</p><button type="button" onClick={retry}>Coba lagi</button>
        </div> :
        days.length ? <>
          <InkHeatmap key={selectedYear} days={days} />
          <div className="activity-stats">
            <div><small>Total kontribusi</small><strong>{stats.totalContributions.toLocaleString('id-ID')}</strong></div>
            <div><small>Hari aktif</small><strong>{stats.activeDaysCount.toLocaleString('id-ID')}</strong></div>
            <div><small>Hari teraktif</small><strong>{stats.maxDay?.count.toLocaleString('id-ID') ?? '—'}</strong></div>
          </div>
          <button className="activity-3d-button" type="button" onClick={openSkyline}>
            <span aria-hidden="true">◇</span> Buka peta 3D <b aria-hidden="true">↗</b>
          </button>
        </> : <p className="activity-status">Belum ada kontribusi untuk periode ini.</p>}
      <dialog ref={dialogRef} className="activity-dialog" data-lenis-prevent
        aria-labelledby="activity-dialog-title" onClose={onClose}
        onClick={event => { if (event.target === event.currentTarget) closeSkyline(); }}>
        <div className="activity-dialog-inner">
          <div className="activity-dialog-heading">
            <div><span className="case-kicker">Peta kontribusi</span><h3 id="activity-dialog-title">Grafik GitHub 3D</h3>
              <p>@{username} · {selectedYear === 'lastYear' ? '1 tahun terakhir' : selectedYear}</p></div>
            <button type="button" onClick={closeSkyline} aria-label="Tutup grafik 3D">×</button>
          </div>
          {skylineOpen && days.length > 0 && <Suspense fallback={<p role="status">Memuat grafik 3D…</p>}>
            <p className="activity-gesture">Seret untuk memutar · Cubit atau gunakan tombol zoom di HP.</p>
            <ContributionSkyline data={days} startDate={days[0].date} endDate={days[days.length - 1].date}
              locale="id-ID" unit="kontribusi" unitPlural="kontribusi" title="Peta kontribusi"
              palette={githubPalette} className="activity-skyline" showStats={false} footer={null} />
          </Suspense>}
        </div>
      </dialog>
    </div>
  );
}

export function ComicActivity() {
  const sectionRef = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); observer.disconnect(); }
    }, { rootMargin: '900px 0px' });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  return (
    <section ref={sectionRef} id="activity" className="comic-activity" aria-labelledby="activity-title">
      <ComicActivityIntro />
      <div className="activity-body">
        {near ? <ActivityRecords /> : <div className="activity-placeholder" aria-hidden="true" />}
      </div>
    </section>
  );
}
