import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Check, Copy, Download, Mail, MapPin, Send } from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';
import { profileData } from '../../data/portfolioData';
import { inquiryTopics } from '../../data/contactTopics';
import './comic-contact.css';

function LetterArt() {
  return (
    <svg className="contact-letter-art" viewBox="0 0 320 170" aria-hidden="true">
      <defs>
        <pattern id="letter-hatch" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 6 6 0" stroke="var(--ink)" strokeWidth="1" />
        </pattern>
      </defs>
      <g fill="none" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round">
        <path d="M18 51 78 61 M6 72 65 76 M23 94 70 89 M237 28 282 15 M246 39 305 27 M257 51 311 43 M230 137 286 147 M218 147 265 160" />
        <path d="m42 42 22 5 M15 104 51 99 M267 61 296 58" />
      </g>
      <g stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round">
        <path d="m69 54 146-29 42 88-147 30z" fill="url(#letter-hatch)" />
        <path d="m61 47 147-29 43 87-148 32z" fill="var(--cream)" />
        <path d="m61 47 94 34 53-63 M103 137l43-52 M251 105l-78-27" fill="none" />
        <path d="m61 47 94 34 53-63" fill="var(--ochre)" />
        <path d="m61 47 94 34 53-63" fill="none" />
        <circle cx="155" cy="81" r="13" fill="var(--red)" />
        <path d="m149 81 5 4 8-10" fill="none" stroke="var(--cream)" strokeWidth="2" />
      </g>
    </svg>
  );
}

function LocalClock() {
  const element = useRef<HTMLTimeElement>(null);
  const [time, setTime] = useState('');
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
    });
    let interval: number | undefined;
    const tick = () => setTime(formatter.format(new Date()).replaceAll('.', ':'));
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(interval);
      if (entry.isIntersecting) {
        tick();
        interval = window.setInterval(tick, 1000);
      }
    });
    if (element.current) observer.observe(element.current);
    return () => { observer.disconnect(); window.clearInterval(interval); };
  }, []);
  return <time ref={element}>{time || '––:––:––'}</time>;
}

export function ComicContact() {
  const section = useRef<HTMLElement>(null);
  const [topic, setTopic] = useState(inquiryTopics[0]);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const resetTimer = useRef<number | undefined>(undefined);
  useEffect(() => {
    const root = section.current;
    if (!root || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('contact-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: '0px 0px 8% 0px' });
    root.querySelectorAll('.contact-panel').forEach(panel => observer.observe(panel));
    root.classList.add('contact-motion');
    return () => { observer.disconnect(); root.classList.remove('contact-motion'); };
  }, []);
  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.contact.email);
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyState('idle'), 3000);
  };
  const mailto = `mailto:${profileData.contact.email}?subject=${encodeURIComponent(topic.subject)}&body=${encodeURIComponent(
    `Halo Aldiansyah,\n\nSaya ingin berdiskusi mengenai topik: ${topic.label}.\n\n[Tulis pesan Anda di sini]\n\nSalam,\n`
  )}`;

  return (
    <section ref={section} id="contact" className="comic-contact" aria-labelledby="contact-title">
      <div className="contact-inner">
        <header className="contact-heading contact-panel">
          <div>
            <span className="contact-kicker">Kontak / Surat terakhir</span>
            <h2 id="contact-title">Mari Berdiskusi &amp; Berkolaborasi</h2>
            <p>Punya ide proyek, kebutuhan rekayasa web, atau peluang kolaborasi? Hubungi saya langsung melalui email dan topik di bawah.</p>
          </div>
          <LetterArt />
        </header>
        <div className="contact-grid">
          <article className="contact-panel contact-compose">
            <div className="contact-bar"><Mail size={17} aria-hidden="true" /> Surat elektronik</div>
            <div className="contact-panel-body">
              <h3>Pilih topik diskusi</h3>
              <div className="contact-topics" role="group" aria-label="Pilih topik diskusi">
                {inquiryTopics.map(item => (
                  <button key={item.id} type="button" aria-pressed={topic.id === item.id} onClick={() => setTopic(item)}>{item.label}</button>
                ))}
              </div>
              <div className="contact-actions">
                <a className="contact-send" href={mailto}><Send size={17} aria-hidden="true" /> Kirim email</a>
                <button type="button" onClick={copyEmail}><Copy size={16} aria-hidden="true" /> Salin email</button>
                <a className="contact-cv" href="/CV_Mochammad_Aldiansyah.pdf" download><Download size={17} aria-hidden="true" /> Unduh CV</a>
              </div>
              <p className="contact-email">{profileData.contact.email}</p>
              <span className="contact-feedback" role="status">
                {copyState === 'copied' && <><Check size={15} aria-hidden="true" /> Email berhasil disalin.</>}
                {copyState === 'error' && 'Gagal menyalin. Pilih alamat email di atas untuk menyalinnya.'}
              </span>
            </div>
          </article>
          <aside className="contact-panel contact-info">
            <div className="contact-bar">Profil kontak</div>
            <div className="contact-panel-body">
              <span className="contact-status">● Tersedia untuk proyek</span>
              <div className="contact-detail"><MapPin size={17} aria-hidden="true" /> {profileData.contact.location} · Remote &amp; Hybrid</div>
              <div className="contact-clock"><span>Waktu lokal (WIB)</span><LocalClock /></div>
              <a className="contact-github" href={profileData.contact.github} target="_blank" rel="noopener noreferrer"><SiGithub size={17} aria-hidden="true" /> GitHub ↗</a>
              <details className="contact-note">
                <summary>Pesan pengembang</summary>
                <p>Terima kasih sudah menjelajahi portofolio ini sampai tuntas! Selalu terbuka untuk ngobrol santai seputar web dev atau kolaborasi proyek seru.</p>
              </details>
            </div>
          </aside>
        </div>
        <footer className="contact-footer contact-panel">
          <span>© {new Date().getFullYear()} {profileData.name} · Full-Stack Web Developer</span>
          <span>Built with React, Vite &amp; Tailwind CSS</span>
          <a href="#top"><ArrowUp size={16} aria-hidden="true" /> Ke atas</a>
        </footer>
      </div>
    </section>
  );
}
