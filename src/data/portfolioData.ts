import type { ProfileData, Project, TechItem, ExperienceItem, CertificateItem } from '../types/portfolio';

export const profileData: ProfileData = {
  name: 'Mochammad Aldiansyah',
  tagline: 'Full-Stack Web Developer',
  education: 'Rekayasa Perangkat Lunak (RPL) - SMK Antartika 1 Sidoarjo',
  status: 'Available for Engineering Roles & Projects',
  bio: 'Siswa Rekayasa Perangkat Lunak (RPL) di SMK Antartika 1 Sidoarjo dengan fokus pada pengembangan aplikasi web modern. Terbiasa membangun sistem backend dengan Laravel dan MySQL serta merancang antarmuka responsif dan interaktif.',
  experienceStart: 'Active Developer',
  avatarUrl: '/aldi.webp',
  interests: [
    'Web Architecture',
    'Backend Development',
    'Frontend Interfaces',
    'Software Reliability',
    'Reactive Interfaces'
  ],
  contact: {
    email: 'gakurealdi@gmail.com',
    github: 'https://github.com/MochammadAldiansyah',
    linkedin: '',
    location: 'Indonesia'
  }
};

export const techStackData: TechItem[] = [
  // client interface layer
  {
    name: 'Vue.js',
    category: 'frontend',
    layer: 'client',
    iconKey: 'vuedotjs',
    color: '#42b883',
    roleTag: 'Reactive UI',
    usageContext: 'Component-driven interfaces with Composition API and <script setup>',
    projectLinks: ['rpl-archive']
  },
  {
    name: 'JavaScript',
    category: 'frontend',
    layer: 'client',
    iconKey: 'javascript',
    color: '#eab308',
    roleTag: 'Scripting Core',
    usageContext: 'Core web scripting, DOM events, and interactive front-end behavior',
    projectLinks: ['rpl-archive', 'noekarta']
  },
  {
    name: 'Tailwind CSS v4',
    category: 'frontend',
    layer: 'client',
    iconKey: 'tailwindcss',
    color: '#06b6d4',
    roleTag: 'Design Tokens',
    usageContext: 'Utility-first styling, design tokens, and fluid responsive layouts',
    projectLinks: ['rpl-archive', 'noekarta']
  },
  {
    name: 'Blade',
    category: 'frontend',
    layer: 'client',
    iconKey: 'laravel',
    color: '#ef4444',
    roleTag: 'Server-Side Template',
    usageContext: 'Server-rendered templating integrated tightly with Laravel',
    projectLinks: ['noekarta', 'portal-pkl']
  },

  // backend engine layer
  {
    name: 'Laravel',
    category: 'backend',
    layer: 'backend',
    iconKey: 'laravel',
    color: '#ef4444',
    roleTag: 'MVC & REST Engine',
    usageContext: 'Robust MVC applications, REST APIs, authentication, RBAC, and transactions',
    projectLinks: ['noekarta', 'portal-pkl']
  },
  {
    name: 'PHP',
    category: 'backend',
    layer: 'backend',
    iconKey: 'php',
    color: '#777bb4',
    roleTag: 'Server Language',
    usageContext: 'Primary server-side language across all Laravel-based web platforms',
    projectLinks: ['noekarta', 'portal-pkl']
  },
  {
    name: 'Node.js',
    category: 'backend',
    layer: 'backend',
    iconKey: 'nodejs',
    color: '#22c55e',
    roleTag: 'Build Tooling',
    usageContext: 'Front-end build tooling and package management for Vite/Vue projects',
    projectLinks: ['rpl-archive']
  },

  // database and cloud persistence layer
  {
    name: 'MySQL',
    category: 'backend',
    layer: 'database',
    iconKey: 'mysql',
    color: '#0284c7',
    roleTag: 'Relational DB',
    usageContext: 'Relational data modeling, migrations, ACID transactions, and optimized indexing',
    projectLinks: ['noekarta', 'portal-pkl']
  },
  {
    name: 'Eloquent ORM',
    category: 'backend',
    layer: 'database',
    iconKey: 'laravel',
    color: '#ef4444',
    roleTag: 'Laravel ORM',
    usageContext: 'Expressive relationships, query building, and migration-driven schema design',
    projectLinks: ['noekarta', 'portal-pkl']
  }
];

export const projectsData: Project[] = [
  {
    id: 'noekarta',
    title: 'Noekarta',
    subtitle: 'Platform Interaktif untuk Mengenal & Menjelajahi Jakarta',
    category: 'fullstack',
    summary: 'Platform web interaktif yang mengajak pengguna mengenal dan menjelajahi Jakarta — mulai dari destinasi, budaya, hingga cerita khas ibu kota dalam satu pengalaman digital.',
    description: 'Noekarta dibangun sebagai media eksplorasi digital tentang Jakarta dengan pendekatan naratif dan visual. Terdiri dari halaman landing experience serta dashboard terautentikasi untuk mengelola konten.',
    architecture: [
      'Backend Laravel dengan arsitektur MVC dan Blade templating engine',
      'Sistem autentikasi & verifikasi akun (Laravel Breeze) untuk area dashboard',
      'Pemisahan bersih antara landing experience publik dan dashboard pengelola',
      'Aset visual interaktif dan tipografi tegas bergaya modern'
    ],
    stack: [
      'Laravel',
      'Blade',
      'PHP',
      'JavaScript',
      'Tailwind CSS',
      'MySQL'
    ],
    highlights: [
      'Live production di noekarta.id',
      'Landing experience publik + dashboard pengelola terautentikasi',
      'Konten budaya & destinasi Jakarta yang dikemas interaktif'
    ],
    challenges: 'Menyusun alur pengalaman eksplorasi yang menarik sekaligus tetap menjaga arsitektur Laravel yang rapi dan mudah dikembangkan.',
    role: 'Full-Stack Web Developer',
    demoUrl: 'https://www.noekarta.id/',
    githubUrl: 'https://github.com/MochammadAldiansyah/Noekarta',
    imageUrl: '/projects/noekarta.webp',
    imageFit: 'cover',
    featured: true,
    metrics: [
      { label: 'Domain', value: 'noekarta.id' },
      { label: 'Stack', value: 'Laravel · Blade' },
      { label: 'Fokus', value: 'Jakarta Explorer' }
    ]
  },
  {
    id: 'rpl-archive',
    title: 'RPL Archive',
    subtitle: 'Website Kelas 12 RPL Bergaya Neo-Brutalist',
    category: 'fullstack',
    summary: 'Website resmi kelas 12 Rekayasa Perangkat Lunak dengan gaya Brutalist/Neo-Brutalist: kontras tinggi, border tebal, dan tipografi raksasa.',
    description: 'RPL Archive adalah arsip digital kelas 12 RPL. Dibangun dengan Vue 3 Composition API dan Vite, lengkap dengan routing, SEO (Open Graph, JSON-LD, sitemap otomatis), serta sentuhan desain neo-brutalist.',
    architecture: [
      'Frontend Vue 3 (Composition API, <script setup>) dengan Vite 6',
      'Styling Tailwind CSS v4 memakai @theme tokens (tanpa tailwind.config.js)',
      'Routing Vue Router 4 dan smooth scroll Lenis',
      'SEO lengkap: canonical, Open Graph, Twitter Card, JSON-LD, sitemap otomatis',
      'Metadata PWA via site.webmanifest'
    ],
    stack: [
      'Vue 3',
      'Vite',
      'Tailwind CSS v4',
      'JavaScript',
      'Vue Router',
      'Lenis'
    ],
    highlights: [
      'Live demo di orang-orangan-erpeel.vercel.app',
      'Desain neo-brutalist yang khas dan mencolok',
      'SEO & PWA yang matang (sitemap otomatis, JSON-LD)'
    ],
    challenges: 'Menyelaraskan gaya neo-brutalist yang ekspresif dengan kualitas teknis (SEO, performa build, dan struktur komponen Vue yang bersih).',
    role: 'Frontend Developer',
    demoUrl: 'https://orang-orangan-erpeel.vercel.app',
    githubUrl: 'https://github.com/MochammadAldiansyah/rpl-archive',
    imageUrl: '/projects/rpl-archive.webp',
    imageFit: 'cover',
    featured: true,
    metrics: [
      { label: 'Framework', value: 'Vue 3 + Vite' },
      { label: 'Gaya', value: 'Neo-Brutalist' },
      { label: 'SEO', value: 'OG · JSON-LD · Sitemap' }
    ]
  },
  {
    id: 'portal-pkl',
    title: 'Portal PKL',
    subtitle: 'Platform Terpadu Penempatan dan Pengelolaan Praktik Kerja Lapangan',
    category: 'fullstack',
    summary: 'Platform yang menghubungkan siswa dengan lowongan PKL dan membantu sekolah serta perusahaan mengelola proses praktik kerja dalam satu sistem.',
    description: 'Portal PKL menyatukan pencarian dan pengajuan lowongan praktik kerja lapangan dengan administrasi kegiatan PKL. Siswa dapat menemukan peluang yang sesuai, perusahaan mengelola lowongan dan peserta, sementara sekolah memantau siswa serta kelas melalui dashboard berbasis peran.',
    architecture: [
      'Aplikasi server-rendered Laravel dengan Blade dan Vite',
      'Akses dashboard dibagi berdasarkan peran siswa, perusahaan, sekolah, pembimbing, dan admin',
      'Alur lowongan dan pengajuan PKL terhubung dengan pengelolaan peserta',
      'Absensi dan jurnal kegiatan PKL dicatat melalui dashboard online'
    ],
    stack: [
      'Laravel 13',
      'PHP 8.4',
      'Blade',
      'JavaScript',
      'MySQL',
      'Tailwind CSS',
      'Vite',
      'Laravel Breeze',
      'Spatie Laravel Permission'
    ],
    highlights: [
      'Pencarian lowongan PKL dan pengajuan secara online',
      'Dashboard terpisah untuk siswa, perusahaan, sekolah, pembimbing, dan admin',
      'Pengelolaan peserta, absensi, serta jurnal kegiatan PKL',
      'Informasi perusahaan dan mitra PKL dalam satu portal'
    ],
    challenges: 'Menyatukan alur PKL dari pencarian lowongan sampai pencatatan kegiatan, sambil menjaga setiap jenis pengguna hanya mengakses dashboard dan tindakan yang sesuai dengan perannya.',
    role: 'Full-Stack Web Developer',
    demoUrl: 'https://portalpekael.up.railway.app/',
    githubUrl: 'https://github.com/MochammadAldiansyah/Project_UKK',
    imageUrl: '/projects/portal-pkl.webp',
    imageFit: 'cover',
    featured: true,
    metrics: [
      { label: 'Framework', value: 'Laravel 13' },
      { label: 'Akses', value: '5 Peran Pengguna' },
      { label: 'Fitur PKL', value: 'Lowongan · Absensi · Jurnal' }
    ]
  }
];

export const experienceData: ExperienceItem[] = [
    {
    id: 'edu-sdn-sumorame',
    period: '2014 - 2021',
    role: 'Sekolah Dasar',
    organization: 'SDN Sumorame Sidoarjo',
    badge: 'Pendidikan Formal',
    category: 'education',
    description:
      'Menempuh pendidikan dasar di SDN Sumorame Sidoarjo, membangun fondasi pembelajaran awal dan rasa ingin tahu terhadap teknologi.',
    highlights: [
      'Fondasi pendidikan dasar',
      'Pengenalan awal teknologi'
    ],
    tech: ['Dasar Pembelajaran']
  },
   {
    id: 'edu-smp-pgri',
    period: '2021 - 2024',
    role: 'Sekolah Menengah Pertama',
    organization: 'SMP PGRI 10 Candi Sidoarjo',
    badge: 'Pendidikan Formal',
    category: 'education',
    description:
      'Menempuh pendidikan menengah pertama di SMP PGRI 10 Candi Sidoarjo sebagai fondasi dasar sebelum melanjutkan ke jenjang kejuruan Rekayasa Perangkat Lunak.',
    highlights: [
      'Fondasi akademik dasar',
      'Awal ketertarikan pada teknologi & komputer'
    ],
    tech: ['Dasar Komputer', 'Teknologi Informasi']
  },
  {
    id: 'edu-smk-antartika',
    period: '2024 - Sekarang',
    role: 'Rekayasa Perangkat Lunak (RPL)',
    organization: 'SMK Antartika 1 Sidoarjo',
    badge: 'Pendidikan Formal',
    category: 'education',
    description:
      'Menempuh pendidikan kejuruan Rekayasa Perangkat Lunak dengan fokus pada pengembangan aplikasi web modern. Terbiasa membangun sistem backend menggunakan Laravel dan MySQL serta merancang antarmuka yang responsif dan interaktif.',
    highlights: [
      'Fokus Pengembangan Aplikasi Web Modern',
      'Backend Laravel & Manajemen Database MySQL',
      'Antarmuka responsif dengan React.js & Tailwind CSS'
    ],
    tech: ['Laravel', 'PHP', 'MySQL', 'React.js', 'JavaScript', 'Tailwind CSS']
  },
  {
    id: 'project-portal-pkl',
    period: '2026',
    role: 'Full-Stack Web Developer',
    organization: 'Portal PKL — Platform Terpadu Praktik Kerja Lapangan',
    badge: 'Project',
    category: 'project',
    description:
      'Membangun Portal PKL untuk membantu siswa menemukan dan mengajukan lowongan praktik kerja, serta menyediakan alur pengelolaan peserta dan aktivitas PKL bagi perusahaan dan sekolah.',
    highlights: [
      'Alur pencarian dan pengajuan lowongan PKL online',
      'Dashboard dengan akses berdasarkan peran pengguna',
      'Pengelolaan data peserta, absensi, dan jurnal PKL',
      'Deployment aplikasi web ke Railway'
    ],
    tech: ['Laravel', 'PHP', 'Blade', 'Tailwind CSS', 'MySQL', 'Vite', 'Railway']
  },
  {
    id: 'project-noekarta',
    period: '2026',
    role: 'Full-Stack Web Developer',
    organization: 'Noekarta — Platform Interaktif Mengenal & Menjelajahi Jakarta',
    badge: 'Project',
    category: 'project',
    description:
      'Platform web interaktif yang mengajak pengunjung menyusuri sejarah Jakarta, mengenal budaya Betawi, menemukan kuliner khas, serta mengeksplorasi landmark kota lewat peta interaktif dan Street View.',
    highlights: [
      'Integrasi Peta Interaktif & Street View',
      'Integrasi data berbasis JSON',
      'Pengujian & deployment ke platform cloud',
      'Live production di noekarta.id'
    ],
    tech: ['Laravel', 'PHP', 'JavaScript', 'MySQL', 'Tailwind CSS', 'Interactive Maps']
  }

];

export const certificateData: CertificateItem[] = [
  {
    id: 'hummatech-ai-creativity-awakens',
    title: 'AI & Creativity Awakens',
    issuer: 'Hummatech',
    year: '2025',
    imageUrl: '/certificates/hummatech-ai-creativity-awakens.webp',
    skills: ['AI', 'Kreativitas']
  },
  {
    id: 'nusantara-digital-city-2026',
    title: 'Kompetisi Website Nusantara Digital City 2026',
    issuer: 'Media Cloud Indonesia',
    year: '2026',
    imageUrl: '/certificates/nusantara-digital-city-2026.webp',
    skills: ['Kompetisi Website']
  },
  {
    id: 'innovation-competition-grand-finalist',
    title: 'Innovation Competition — Grand Finalist',
    issuer: 'Jagoan Hosting Innovation Competition',
    year: '2026',
    imageUrl: '/certificates/innovation-competition-grand-finalist.webp',
    skills: ['Inovasi', 'Kompetisi']
  },
  {
    id: 'kelas-industri-terbaik-3',
    title: 'Penghargaan Terbaik ke-3 — Kelas Industri',
    issuer: 'Kelas Industri',
    year: '2026',
    imageUrl: '/certificates/kelas-industri-terbaik-3.webp',
    skills: ['Laravel', 'Web Programming']
  },
  {
    id: 'open-z-techpreneur-2026',
    title: 'Open-Z Techpreneur: Digital Solutions for a Sustainable Future',
    issuer: 'Telkom University',
    year: '2026',
    imageUrl: '/certificates/open-z-techpreneur-2026.webp',
    skills: ['Techpreneur', 'Digital Solutions']
  },
  {
    id: 'imphnen-member-2026',
    title: 'Sertifikat Member Resmi',
    issuer: 'IMPHNEN',
    year: '2026',
    imageUrl: '/certificates/imphnen-member-2026.webp',
    skills: ['Komunitas']
  }
];
