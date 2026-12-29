import { useEffect, useRef } from 'react';
import { profileData } from '../../data/portfolioData';
import { useLenisSmoothScroll } from '../../hooks/useLenisSmoothScroll';
import { ComicAbout } from './ComicAbout';
import { ComicCaseStudies } from './ComicCaseStudies';
import { ComicTechGallery } from './ComicTechGallery';
import { ComicActivity } from './ComicActivity';
import { ComicMilestone } from './ComicMilestone';
import { ComicDock } from './ComicDock';
import { ComicCertificates } from './ComicCertificates';
import { ComicContact } from './ComicContact';
import './comic-hero.css';

const captions = [
  'Bab I. Perjalanan seorang Full-Stack Web Developer.',
  'Langkah demi langkah, dari rasa ingin tahu.',
  'Mengenal Mochammad Aldiansyah.',
  'Siswa RPL di SMK Antartika 1 Sidoarjo.',
  'Membangun aplikasi web dengan Laravel dan MySQL.',
  'Kenali lebih dekat perjalanan dan keahlian saya.',
];
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const span = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const ease = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
type Box = { x: number; y: number; w: number; h: number };
type Art = { w: number; h: number; fx: number; fy: number };

const walk: Art = { w: 1536, h: 1024, fx: 0.48, fy: 0.70 };
const face: Art = { w: 720, h: 880, fx: 0.58, fy: 0.40 };
const cliff: Art = { w: 1536, h: 1024, fx: 0.50, fy: 0.50 };
const cliffDisc = { x: 0.512, y: 0.43, radius: 0.027 };

function cover(art: Art, w: number, h: number, zoom: number, fx = art.fx, fy = art.fy) {
  const scale = Math.max(w / art.w, h / art.h) * zoom;
  const iw = art.w * scale, ih = art.h * scale;
  return { x: clamp(w / 2 - fx * iw, w - iw, 0), y: clamp(h / 2 - fy * ih, h - ih, 0), w: iw, h: ih };
}
function place(el: HTMLElement, x: number, y: number, extra = '') {
  el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)${extra}`;
}
function size(el: HTMLElement, w: number, h: number) {
  el.style.width = `${w}px`;
  el.style.height = `${h}px`;
}
function camera(el: HTMLElement, art: Art, w: number, h: number, zoom: number, fx = art.fx, fy = art.fy) {
  const box = cover(art, w, h, zoom, fx, fy);
  size(el, box.w, box.h);
  place(el, box.x, box.y);
  return box;
}

export function ComicHero() {
  useLenisSmoothScroll(true);
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current, stage = stageRef.current;
    if (!track || !stage) return;
    const get = <T extends HTMLElement>(selector: string) => stage.querySelector<T>(selector)!;
    const A = get('.ink-panel-a'), B = get('.ink-panel-b'), C = get('.ink-panel-c');
    const aCam = get('.ink-cam-a'), bCam = get('.ink-cam-b'), cCam = get('.ink-cam-c');
    const hand = get('.ink-hand'), handEnd = get('.ink-hand-end');
    const moon = get('.ink-moon'), cliffDot = get('.ink-cliff-disc'), cliffArt = get('.ink-cliff-art');
    const title = get('.ink-title'), titleChars = [...stage.querySelectorAll<HTMLElement>('.ink-title-char')];
    const caps = [...stage.querySelectorAll<HTMLElement>('.ink-cap')];
    const typed = caps.map(el => el.querySelector<HTMLElement>('.ink-typed')!);
    const navChapter = get('.ink-chapter'), hint = get('.ink-hint');
    const disc = get('.ink-disc'), outro = get('.ink-outro');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let W = 0, H = 0, G = 0, portrait = false, inset = 0;
    let wide: Box = { x: 0, y: 0, w: 0, h: 0 };
    let tall: Box = { x: 0, y: 0, w: 0, h: 0 };
    let frame = 0, visible = true, target = 0, p = 0;
    let last = 0, introTime = 0;
    const capLengths = caps.map(() => -1);

    const layout = () => {
      W = stage.clientWidth;
      H = stage.clientHeight;
      if (!W || !H) return;
      G = W < 640 ? 16 : 32;
      portrait = W < H * 0.9;
      const top = 64, bottom = 44;
      const aw = W - G * 2, ah = Math.max(100, H - top - bottom);
      const fw = portrait ? aw : Math.min(aw, ah * 1.5);
      const fh = portrait ? Math.min(ah, fw * 1.3) : fw / 1.5;
      const tw = portrait ? aw : Math.min(aw, ah * 0.72);
      const th = portrait ? Math.min(ah, tw * 1.35) : tw / 0.72;
      wide = { x: (W - fw) / 2, y: top + (ah - fh) / 2, w: fw, h: fh };
      tall = { x: (W - tw) / 2, y: top + (ah - th) / 2, w: tw, h: th };
      inset = Math.max(64, Math.min(fw * (portrait ? 0.30 : 0.20), 230));
      for (const el of [A, C]) size(el, wide.w, wide.h);
      size(hand, inset, inset * 1.035);
      size(handEnd, inset, inset * 1.035);
      title.style.fontSize = '100px';
      const natural = title.scrollWidth || 500;
      const fs = Math.min(wide.w * (portrait ? 0.90 : 0.5) * 100 / natural, wide.h * 0.3);
      title.style.fontSize = `${fs}px`;
      const titleY = wide.h * 0.06;
      place(title, wide.w * 0.05, titleY);
      outro.style.top = `${H * 0.36}px`;
      outro.style.fontSize = `${Math.min(W * (portrait ? 0.09 : 0.055), H * 0.11)}px`;
      const outside = W >= tall.w + 560 + G * 2;
      const positions = [
        { x: null, y: portrait ? titleY + title.offsetHeight + 12 : wide.h * 0.06, right: wide.w * 0.04, w: wide.w * (portrait ? 0.70 : 0.36) },
        { x: wide.w * (portrait ? 0.08 : 0.30), y: null, right: 0, w: wide.w * (portrait ? 0.62 : 0.34) },
        { x: outside ? -Math.min(300, (W - tall.w) / 2 - G - 12) - 22 : tall.w * 0.05, y: outside ? tall.h * 0.22 : tall.h * 0.05, right: 0, w: outside ? Math.min(300, (W - tall.w) / 2 - G - 12) : tall.w * 0.7 },
        { x: outside ? tall.w + 22 : null, y: outside ? tall.h * 0.65 : null, right: tall.w * 0.05, w: outside ? Math.min(300, (W - tall.w) / 2 - G - 12) : tall.w * 0.8 },
        { x: wide.w * 0.04, y: wide.h * 0.06, right: 0, w: wide.w * (portrait ? 0.5 : 0.28) },
        { x: wide.w * 0.04, y: null, right: 0, w: wide.w * (portrait ? 0.5 : 0.3) },
      ];
      caps.forEach((el, i) => {
        const pos = positions[i], panelH = i === 2 || i === 3 ? tall.h : wide.h;
        el.style.maxWidth = `${Math.max(100, pos.w)}px`;
        const panelW = i === 2 || i === 3 ? tall.w : wide.w;
        const x = pos.x ?? panelW - pos.right - el.offsetWidth;
        const y = pos.y ?? panelH - panelH * 0.06 - el.offsetHeight;
        place(el, x, y);
      });
    };
    const draw = (now: number) => {
      frame = 0;
      if (!visible || document.hidden || reduced.matches) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      introTime = Math.min(2.2, introTime + dt);
      const intro = clamp(introTime / 2.2);
      p += (target - p) * (1 - Math.exp(-dt / 0.18));
      if (Math.abs(target - p) < 0.0001) p = target;
      const open = easeOut(span(intro, 0.02, 0.4));
      const aOut = ease(span(p, 0.30, 0.42));
      const faceIn = easeOut(span(p, 0.14, 0.20));
      const grow = ease(span(p, 0.30, 0.42));
      const bOut = ease(span(p, 0.59, 0.66));
      const cIn = easeOut(span(p, 0.60, 0.68));
      A.style.clipPath = open < 1 ? `inset(0 0 ${(1 - open) * 100}% 0)` : '';
      place(A, wide.x, wide.y - aOut * (wide.y + wide.h + 40), ` rotateX(${aOut * 32}deg)`);
      A.style.visibility = aOut >= 1 ? 'hidden' : 'visible';
      camera(aCam, walk, wide.w, wide.h, mix(1.3, 1.12, easeOut(span(intro, 0.05, 0.9))) - 0.12 * ease(span(p, 0, 0.1)) + 0.06 * span(p, 0.1, 0.38));
      titleChars.forEach((ch, i) => {
        const k = easeOut(span(intro, 0.3 + i * 0.035, 0.6 + i * 0.035));
        ch.style.opacity = String(k);
        ch.style.transform = `translateY(${(1 - k) * 0.25}em)`;
      });
      const handIn = easeOut(span(p, 0.07, 0.13));
      place(hand, -Math.min(inset * 0.22, wide.x - 8) - (1 - handIn) * (wide.x + inset * 1.2), wide.h * 0.5, ` rotate(${(1 - handIn) * -10 - 2}deg)`);
      hand.style.visibility = handIn > 0 ? 'visible' : 'hidden';
      const iw = inset * 1.05, ih = iw * 1.25;
      const ix = wide.x + wide.w - iw + Math.min(iw * 0.22, W - wide.x - wide.w - 8) + (1 - faceIn) * (W - wide.x - wide.w + iw * 1.2);
      const bw = mix(iw, tall.w, grow), bh = mix(ih, tall.h, grow);
      size(B, bw, bh);
      place(B, mix(ix, tall.x, grow), mix(wide.y + wide.h * 0.36, tall.y, grow) - bOut * (tall.y + tall.h + 40), ` rotate(${(1 - grow) * 3}deg) rotateX(${bOut * 28}deg)`);
      B.style.visibility = faceIn > 0 && bOut < 1 ? 'visible' : 'hidden';
      camera(bCam, face, bw, bh, mix(1.10, 1, grow), mix(0.62, face.fx, grow), mix(0.40, face.fy, grow));
      const pushT = span(p, 0.84, 0.94), push = pushT * pushT;
      place(C, wide.x, wide.y + (1 - cIn) * (H - wide.y + 40), ` rotateX(${(1 - cIn) * -18}deg)`);
      C.style.visibility = cIn > 0 ? 'visible' : 'hidden';
      const cc = camera(cCam, cliff, wide.w, wide.h, 1 + 1.6 * push, mix(cliff.fx, cliffDisc.x, ease(pushT)), mix(cliff.fy, cliffDisc.y, ease(pushT)));
      const moonRise = easeOut(span(p, 0.61, 0.74));
      moon.style.top = `${mix(0.50, 40 / 1024, moonRise) * 100}%`;
      moon.style.visibility = moonRise > 0 ? 'visible' : 'hidden';
      const dotIn = easeOut(span(p, 0.80, 0.84));
      cliffDot.style.opacity = String(dotIn);
      const blur = 6 * ease(span(p, 0.80, 0.92));
      cliffArt.style.filter = blur > 0.01 ? `blur(${blur.toFixed(2)}px)` : 'none';

      const endIn = easeOut(span(p, 0.74, 0.79));
      place(handEnd, wide.w - inset + Math.min(inset * 0.22, W - wide.x - wide.w - 8) + (1 - endIn) * (W - wide.x - wide.w + inset * 1.3), wide.h * 0.44, ` rotate(${(1 - endIn) * 10 + 2}deg)`);
      handEnd.style.visibility = endIn > 0 ? 'visible' : 'hidden';
      const flood = ease(span(p, 0.90, 0.97));
      if (cIn >= 1 && p >= 0.90) {
        const cx = wide.x + cc.x + cliffDisc.x * cc.w, cy = wide.y + cc.y + cliffDisc.y * cc.h;
        const far = Math.max(Math.hypot(cx, cy), Math.hypot(W - cx, cy), Math.hypot(cx, H - cy), Math.hypot(W - cx, H - cy)) + 4;
        const r = mix(cliffDisc.radius * cc.w, far, flood);
        size(disc, r * 2, r * 2);
        place(disc, cx - r, cy - r);
        disc.style.visibility = 'visible';
      } else disc.style.visibility = 'hidden';
      const oi = easeOut(span(p, 0.97, 1));
      outro.style.opacity = String(oi);
      outro.style.visibility = oi > 0 ? 'visible' : 'hidden';
      outro.style.transform = `translateY(${(1 - oi) * 24}px)`;
      stage.style.setProperty('--flood', flood >= 1 ? '#f6ecd6' : '#0b0a09');
      const beats = [[0, 0.05], [0.19, 0.25], [0.42, 0.47], [0.47, 0.53], [0.68, 0.73], [0.75, 0.80]];
      caps.forEach((el, i) => {
        let t = span(p, beats[i][0], beats[i][1]);
        if (i === 0) t = Math.max(t, span(intro, 0.55, 1));
        if ((i === 2 || i === 3) && grow < 1) t = 0;
        const n = Math.round(captions[i].length * t);
        if (n !== capLengths[i]) {
          capLengths[i] = n;
          typed[i].textContent = captions[i].slice(0, n);
        }
        el.style.visibility = t > 0 ? 'visible' : 'hidden';
        el.classList.toggle('ink-typing', t > 0 && t < 1);
      });
      const ch = p < 0.38 ? 'I' : p < 0.60 ? 'II' : 'III';
      if (navChapter.textContent !== `Ch. ${ch} / III`) navChapter.textContent = `Ch. ${ch} / III`;
      hint.style.opacity = String(0.6 * span(intro, 0.8, 1) * (1 - span(p, 0.01, 0.05)));
      if (intro < 1 || p !== target) frame = requestAnimationFrame(draw);
      else last = 0;
    };
    const schedule = () => {
      if (!frame && visible && !document.hidden && !reduced.matches) {
        frame = requestAnimationFrame(draw);
      }
    };
    const onScroll = () => {
      const distance = Math.max(1, track.offsetHeight - H);
      target = clamp(-track.getBoundingClientRect().top / distance);
      schedule();
    };
    const resize = new ResizeObserver(() => { layout(); onScroll(); });
    resize.observe(stage);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible && frame) { cancelAnimationFrame(frame); frame = 0; }
      if (visible) onScroll();
    });
    observer.observe(track);
    const onVisibility = () => {
      if (document.hidden && frame) { cancelAnimationFrame(frame); frame = 0; }
      else if (!document.hidden) onScroll();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    reduced.addEventListener('change', onScroll);
    let mounted = true;
    document.fonts.ready.then(() => { if (mounted) { layout(); onScroll(); } });
    layout();
    onScroll();
    p = target;
    return () => {
      mounted = false;
      if (frame) cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      reduced.removeEventListener('change', onScroll);
    };
  }, []);

  const cap = (i: number) => (
    <p className="ink-cap">
      <span className="ink-sr">{captions[i]}</span>
      <span className="ink-ghost" aria-hidden="true">{captions[i]}</span>
      <span aria-hidden="true"><span className="ink-typed" /><i className="ink-caret" /></span>
    </p>
  );

  return (
    <main className="comic-page" id="top">
      <ComicDock />
      <section ref={trackRef} className="ink-track" aria-label="Komik portofolio">
        <div ref={stageRef} className="ink-stage">
          <div className="ink-panel ink-panel-a">
            <div className="ink-frame">
              <img className="ink-cam ink-cam-a" src="/comic/hero/hero.webp" width="1536" height="1024" fetchPriority="high" alt="Developer berjubah oker berjalan di dataran retak." />
              <h1 className="ink-title" aria-label={profileData.name}>
                {Array.from('Aldiansyah').map((c, i) => <span key={i} className="ink-title-char" aria-hidden="true">{c}</span>)}
              </h1>
            </div>
            <div className="ink-inset ink-hand" aria-hidden="true"><img src="/comic/hero/tangan.webp" width="686" height="996" alt="" decoding="async" /></div>
            {cap(0)}{cap(1)}
          </div>
          <div className="ink-panel ink-panel-b">
            <div className="ink-frame"><img className="ink-cam ink-cam-b" src="/comic/hero/wajah.webp" width="720" height="880" alt="Close-up wajah karakter." decoding="async" /></div>
            {cap(2)}{cap(3)}
          </div>
          <div className="ink-panel ink-panel-c">
            <div className="ink-frame">
              <div className="ink-cam ink-cam-c">
                <div className="ink-cliff-art">
                  <img className="ink-cliff-layer" src="/comic/cliff/tebing.webp" width="1536" height="1024" alt="Karakter menaiki tangga menuju tebing batu." decoding="async" />
                <div className="ink-moon-window" aria-hidden="true">
                  <img className="ink-moon" src="/comic/cliff/bulan.webp" width="976" height="964" alt="" decoding="async" />
                </div>
                </div>
                <span className="ink-cliff-disc" aria-hidden="true" />
              </div>
            </div>
            <div className="ink-inset ink-hand-end" aria-hidden="true"><img src="/comic/cliff/kaki.webp" width="1472" height="949" alt="" decoding="async" /></div>
            {cap(4)}{cap(5)}
          </div>
          <div className="ink-disc" aria-hidden="true" />
          <p className="ink-outro">Tentang Saya<span>{profileData.name} · Full-Stack Web Developer</span></p>
          <nav className="ink-nav" aria-label="Navigasi komik">
            <span className="ink-chapter">Ch. I / III</span>
          </nav>
          <span className="ink-hint" aria-hidden="true">Scroll untuk membaca</span>
        </div>
      </section>
      <section className="ink-static" aria-label="Versi tanpa animasi">
        <h1>{profileData.name}</h1>
        <img src="/comic/hero/hero.webp" alt="Developer berjalan di dataran retak." />
        <p>{captions[0]} {captions[1]}</p>
        <img src="/comic/hero/wajah.webp" alt="Close-up wajah karakter." />
        <p>{captions[2]} {captions[3]}</p>
        <img src="/comic/cliff/tebing-statis.webp" alt="Karakter menaiki tangga menuju tebing dengan bulan di belakang dan lingkaran merah di tengah tebing." />
        <img src="/comic/cliff/kaki.webp" alt="Close-up kaki karakter." />
        <p>{captions[4]} {captions[5]}</p>
      </section>
      <ComicAbout />
      <ComicCaseStudies />
      <ComicTechGallery />
      <ComicActivity />
      <ComicMilestone />
      <ComicCertificates />
      <ComicContact />
    </main>
  );
}
