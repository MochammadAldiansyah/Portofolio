import { useEffect, useState } from 'react';
import { Activity, Award, Compass, FolderOpen, House, Layers3, Mail, UserRound } from 'lucide-react';
import './comic-dock.css';

const chapters = [
  { label: 'Sampul', href: '#top', icon: House },
  { label: 'Tentang saya', href: '#about', icon: UserRound },
  { label: 'Studi kasus', href: '#projects', icon: FolderOpen },
  { label: 'Tech stack', href: '#stack', icon: Layers3 },
  { label: 'Aktivitas', href: '#activity', icon: Activity },
  { label: 'Milestone', href: '#journey', icon: Compass },
  { label: 'Sertifikat', href: '#certificates', icon: Award },
  { label: 'Kontak', href: '#contact', icon: Mail },
];

export function ComicDock() {
  const [active, setActive] = useState('#top');

  useEffect(() => {
    const targets = chapters.flatMap(chapter => {
      const element = chapter.href.startsWith('#') ? document.getElementById(chapter.href.slice(1)) : null;
      return element ? [{ href: chapter.href, element }] : [];
    });
    let frame = 0;
    let offsets: { href: string; top: number }[] = [];
    const update = () => {
      frame = 0;
      const readingLine = window.scrollY + window.innerHeight * 0.35;
      let current = '#top';
      for (const target of offsets) {
        if (target.top <= readingLine) current = target.href;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const measure = () => {
      offsets = targets.map(({ href, element }) => ({
        href, top: element.getBoundingClientRect().top + window.scrollY,
      }));
      schedule();
    };
    const observer = new ResizeObserver(measure);
    const page = document.querySelector('.comic-page');
    if (page) observer.observe(page);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav className="comic-dock" aria-label="Navigasi portofolio">
      {chapters.map(({ label, href, icon: Icon }) => (
        <a
          key={href} href={href} aria-label={label}
          aria-current={active === href ? 'location' : undefined}
          className="comic-dock-item"
          onClick={event => {
            if (!href.startsWith('#') || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            const target = document.getElementById(href.slice(1));
            if (!target) return;
            event.preventDefault();
            if (window.location.hash !== href) window.history.pushState(null, '', href);
            target.scrollIntoView({
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
            });
          }}
        >
          <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
