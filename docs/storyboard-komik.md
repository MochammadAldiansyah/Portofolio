# Storyboard portofolio komik

Status menunggu persetujuan. Sumber fakta `src/data/portfolioData.ts` dan interaksi repo lama. Ilustrasi di bawah adalah visual metaforis, bukan dokumentasi kejadian atau tempat. Belum ada implementasi atau gambar baru.

## Arah visual

Kertas krem, tinta hitam bertekstur dengan arsiran tangan, satu aksen oker. Frame bergaris tinta, caption mesin tik sebagai HTML, inset kecil dari samping, kamera mendekat dan menjauh mengikuti scroll halaman. Semua teks dan tombol tetap HTML yang bisa dipilih dan diakses. Foto `public/aldi.webp` menjadi referensi wajah awal. Samakan wajah, rambut dan ciri yang terlihat di foto pada seluruh ilustrasi. Buat lembar referensi karakter sebelum menggambar panel. Kostum netral yang konsisten merupakan pilihan visual sementara untuk disetujui. Jangan menggambar teks, logo, angka, atau UI palsu di ilustrasi.

Prompt dasar untuk setiap panel: ilustrasi komik tinta tangan di atas kertas krem, arsiran silang, kontras tinta kuat, aksen oker tunggal, karakter utama berdasarkan foto referensi public/aldi.webp dengan wajah konsisten, tanpa tulisan atau watermark. Sisakan ruang kosong untuk caption HTML. Gunakan komposisi dan fokus di bawah. Ukuran adalah master gambar, ekspor WebP responsif setelah disetujui.

## I · Hero — Sampul
- H1 · 1536 × 1024, lanskap. Medium wide karakter di sisi kanan memegang laptop, garis tinta membentuk halaman terbuka di sekelilingnya. Ruang kiri atas kosong untuk nama. Fokus kamera (0.69, 0.48). Caption “Mochammad Aldiansyah · Full-Stack Web Developer”. Kamera membuka dari close-up tangan ke medium wide, inset tangan masuk dari kiri. CTA Lihat Proyek, Download CV dan GitHub memakai tujuan lama.
- Inset H1a · 1024 × 1024. Close-up tangan di atas keyboard dengan garis arsiran, objek di tengah bawah, fokus (0.50, 0.62). Masuk dari kiri saat scroll, lalu menyatu dengan frame berikutnya.

## II · Profil
- A1 · 1536 × 1024. Karakter meninjau diagram abstrak pada meja kerja, wajah di kanan, ruang caption di kiri, fokus (0.68, 0.42). Caption “Siswa RPL di SMK Antartika 1 Sidoarjo, berfokus pada pengembangan aplikasi web modern.” Kamera bergeser pelan ke diagram. Tampilkan bio lengkap, status dan minat dari profileData sebagai teks HTML.

## III · Studi kasus
- P1 · 1536 × 1024. Karakter memeriksa peta Jakarta abstrak di meja, wajah kanan atas, fokus (0.69, 0.42). Caption “Noekarta — Platform Interaktif untuk Mengenal & Menjelajahi Jakarta”. Inset proyek memakai screenshot asli `/projects/noekarta.webp`. Kamera bergeser ke inset.
- P2 · 1536 × 1024. Karakter membentangkan lembar arsip dengan blok geometris, fokus wajah (0.66, 0.39), ruang kiri. Caption “RPL Archive — Website Kelas 12 RPL Bergaya Neo-Brutalist”. Inset screenshot asli `/projects/rpl-archive.webp`. Frame sebelumnya meluncur keluar.
- P3 · 1536 × 1024. Karakter mengamati diagram alur siswa dan perusahaan tanpa tulisan, fokus (0.65, 0.44). Caption “Portal PKL — Platform Terpadu Penempatan dan Pengelolaan Praktik Kerja Lapangan”. Inset screenshot asli `/projects/portal-pkl.webp`. Kamera mendekat lalu berhenti.
- Setiap proyek menampilkan tombol Studi Kasus, Live Demo, GitHub dari data asli. Detail, arsitektur, stack, tantangan dan peran tetap dapat dibuka dalam dialog yang bisa digulir dan ditutup.

## IV · Tech Stack
- T1 · 1536 × 1024. Karakter menyusun tiga lembar diagram transparan secara metaforis di meja, wajah kiri atas, fokus (0.36, 0.40). Caption “Tech Stack & Tools”. Inset dari kanan memperlihatkan lapisan Client, Backend, Database melalui HTML. Kamera bergeser antarlapisan saat dipilih. Daftar dan tautan proyek berasal dari techStackData.

## V · Aktivitas
- G1 · 1536 × 1024. Karakter di depan papan kotak-kotak seperti kalender, wajah kiri, papan kanan, fokus (0.70, 0.48). Caption “Kontribusi & Aktivitas Kode”. Kamera mendekat ke papan, lalu menampilkan grid kontribusi HTML dari API lama, pilihan tahun dan statistik aktual. Tombol grafik 3D membuka modal 3D lama secara lazy. Sediakan status loading dan error, tanpa angka rekaan.

## VI · Perjalanan
Satu panel per entri experienceData, sesuai urutan. Adegan sekolah bersifat ilustratif tanpa mengklaim bentuk bangunan atau peristiwa nyata.
- J1 · 1024 × 1536, potret. Karakter versi usia sekolah dasar dengan ciri wajah konsisten memegang buku di latar ruang kelas generik, fokus (0.52, 0.35). Caption “2014–2021 · Sekolah Dasar · SDN Sumorame Sidoarjo”. Kamera turun dari wajah ke buku. Teks pendamping tentang fondasi belajar dan pengenalan awal teknologi.
- J2 · 1024 × 1536. Karakter usia SMP menatap komputer di ruang belajar generik, fokus (0.56, 0.38). Caption “2021–2024 · SMP PGRI 10 Candi Sidoarjo”. Inset layar masuk dari kanan, kamera mendekat. Teks pendamping tentang fondasi akademik dan awal ketertarikan komputer.
- J3 · 1024 × 1536. Karakter usia sekarang mengerjakan aplikasi di laptop, fokus (0.54, 0.39). Caption “2024–Sekarang · RPL · SMK Antartika 1 Sidoarjo”. Kamera turun ke diagram backend dan database. Tampilkan rincian Laravel, MySQL dan antarmuka dari data.
- J4 · 1024 × 1536. Karakter usia sekarang meninjau sketsa alur PKL, fokus (0.55, 0.40). Caption “2026 · Full-Stack Web Developer · Portal PKL”. Inset screenshot Portal PKL masuk dari kiri. Tampilkan pencarian, pengajuan, dashboard peran, absensi dan jurnal sesuai data.
- J5 · 1024 × 1536. Karakter meninjau peta Jakarta dan laptop, fokus (0.52, 0.38). Caption “2026 · Full-Stack Web Developer · Noekarta”. Kamera mundur memperlihatkan peta, inset screenshot Noekarta masuk dari kanan. Tampilkan peta interaktif, Street View, integrasi JSON dan deployment sesuai data.

## VII · Sertifikat
Setiap panel memakai ilustrasi baru sebagai bingkai pendamping. Dokumen asli tetap ditampilkan utuh dengan object-fit contain dan dapat dibuka penuh melalui modal. Judul, penerbit dan tahun sebagai HTML.
- C1 · 1536 × 1024. Karakter menata lembar sertifikat di meja, wajah kiri atas, ruang dokumen kanan, fokus (0.35, 0.36). Caption “AI & Creativity Awakens · Hummatech · 2025”. Inset dokumen asli masuk dari kanan.
- C2 · 1536 × 1024. Karakter memeriksa portofolio desain web, wajah kiri, ruang dokumen kanan, fokus (0.36, 0.38). Caption “Kompetisi Website Nusantara Digital City 2026 · Media Cloud Indonesia”. Frame bergeser horizontal mengikuti scroll halaman.
- C3 · 1536 × 1024. Karakter memegang map karya, wajah kiri atas, fokus (0.35, 0.36). Caption “Innovation Competition — Grand Finalist · Jagoan Hosting Innovation Competition · 2026”. Inset dokumen asli dari kanan.
- C4 · 1536 × 1024. Karakter meninjau catatan pemrograman, wajah kiri atas, fokus (0.36, 0.36). Caption “Penghargaan Terbaik ke-3 — Kelas Industri · Kelas Industri · 2026”. Kamera mendekat ke dokumen asli.
- C5 · 1536 × 1024. Karakter meninjau sketsa gagasan digital, wajah kiri atas, fokus (0.36, 0.36). Caption “Open-Z Techpreneur: Digital Solutions for a Sustainable Future · Telkom University · 2026”. Inset dari kanan.
- C6 · 1536 × 1024. Karakter menyimpan map arsip, wajah kiri atas, fokus (0.36, 0.36). Caption “Sertifikat Member Resmi · IMPHNEN · 2026”. Kamera mundur menuju bab kontak.

## VIII · Kontak
- K1 · 1536 × 1024. Karakter menghadap pembaca di meja dengan laptop tertutup, sisi kanan, ruang kiri untuk tautan, fokus (0.68, 0.40). Caption “Mari Berdiskusi & Berkolaborasi”. Kamera perlahan menjauh dan berhenti. Email, GitHub, lokasi Indonesia, salin email, pilihan topik dan tombol kirim via mailto memakai data lama. Tombol kembali ke atas.

## Gerak dan aksesibilitas

Scroll halaman biasa dengan sticky stage per bab bila diperlukan. Caption mengetik mengikuti progres scroll dan memiliki teks lengkap untuk pembaca layar. Inset masuk dari samping, transisi antarpanel memakai transform dan opacity. Tidak memakai blur per frame. Gunakan IntersectionObserver untuk mengaktifkan hanya bab terlihat, satu rAF saat progres berubah, berhenti setelah stabil atau tab tersembunyi, bersihkan listener dan rAF saat unmount. Hormati reduced motion dengan panel statis dan caption lengkap. Di HP gunakan frame potret, caption di luar area fokus dan kontrol sentuh yang jelas. Lazy load gambar di bawah hero, dimensi eksplisit dan srcset WebP. Pastikan tautan, modal, dan navigasi keyboard tetap berfungsi.

## Tahap berikutnya

Setelah storyboard disetujui, buat hero dan journey saja dengan placeholder lokal berlabel. Pertahankan web lama sebagai jalur terpisah. Minta pemeriksaan sebelum bab lain diimplementasikan. Tidak merge atau deploy.
