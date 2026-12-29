import { useState } from 'react';
import { profileData } from '../../data/portfolioData';

const chapters = [
  {
    label: 'Web',
    title: 'Fullstack Web Development',
    subtitle: 'Laravel & Vue',
    description: 'Membangun aplikasi web end-to-end dengan backend Laravel / PHP dan frontend modern Vue 3. Terbiasa mengelola pemodelan database relasional, optimasi query SQL, integrasi REST API, dan antarmuka reaktif yang responsif.',
    tags: ['Laravel', 'PHP', 'Vue 3', 'Blade', 'MySQL', 'Tailwind CSS'],
  },
  {
    label: 'Backend',
    title: 'Backend Engineering',
    subtitle: 'Laravel, PHP, RBAC & REST APIs',
    description: 'Membangun backend Laravel dengan pemodelan data relasional, Eloquent ORM, autentikasi, manajemen peran (RBAC), serta integrasi REST API untuk kebutuhan sistem.',
    tags: ['Laravel', 'PHP', 'Eloquent ORM', 'MySQL', 'RBAC', 'REST APIs', 'Blade'],
  },
  {
    label: 'Data',
    title: 'Database & Data Modeling',
    subtitle: 'MySQL & Eloquent ORM',
    description: 'Merancang skema database relasional MySQL, mengelola relasi antar tabel dengan Eloquent ORM, serta menulis query dan migrasi yang terstruktur untuk kebutuhan aplikasi.',
    tags: ['MySQL', 'Eloquent ORM', 'Relational Design', 'Migrations', 'Query Optimization'],
  },
];

export function ComicAbout() {
  const [selection, setSelection] = useState({ index: 0, backward: false });
  const active = selection.index;

  return (
    <section id="about" className="comic-about" aria-labelledby="comic-about-title">
      <div className="about-paper">
        <header className="about-heading">
          <span className="about-kicker">Bab 02 / Tentang Saya</span>
          <h2 id="comic-about-title">{profileData.name}</h2>
          <p>{profileData.tagline}</p>
        </header>

        <div className="about-grid">
          <figure className="about-portrait">
            <div className="about-photo">
              <img src="/comic/profile/aldian-profile.webp" alt={`Foto profil ${profileData.name}`} width="900" height="1600" loading="lazy" decoding="async" />
            </div>
            <figcaption>
              <span>Profil</span>
              <strong>{profileData.education}</strong>
            </figcaption>
          </figure>

          <div className="about-content">
            <p className="about-bio">{profileData.bio}</p>
            <div className="about-selector" aria-label="Fokus pengembangan">
              {chapters.map((item, index) => (
                <button key={item.label} type="button" aria-pressed={active === index} onClick={() => setSelection({ index, backward: index < active })}>
                  <small>0{index + 1}</small> {item.label}
                </button>
              ))}
            </div>
            <div className={`about-panels${selection.backward ? ' about-backward' : ''}`} aria-live="polite">
              {chapters.map((chapter, index) => (
                <article key={chapter.label} className={`about-focus${active === index ? ' is-active' : ''}`} aria-hidden={active !== index}>
                  <span className="about-focus-label">{chapter.subtitle}</span>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.description}</p>
                  <ul className="about-tags" aria-label="Teknologi">
                    {chapter.tags.map(tag => <li key={tag}>{tag}</li>)}
                  </ul>
                </article>
              ))}
            </div>
            <div className="about-links">
              <a href="#projects">Lihat proyek ↗</a>
              <a href={profileData.contact.github}>GitHub ↗</a>
              <a href="/CV_Mochammad_Aldiansyah.pdf" download>Unduh CV ↓</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
