# Serah-terima AI · Portofolio komik Aldiansyah

## Konteks dan batasan

Pemilik repo sedang mengubah portofolio menjadi komik interaktif yang dibaca dengan scroll biasa. Komunikasikan dengan bahasa Indonesia santai. User memberi arahan bertahap dan sering mengecek sendiri di Brave. Ikuti permintaan terbaru, pertahankan perubahan yang sudah ada, dan verifikasi visual setelah perubahan.

- Repo `/home/aldi/Documents/project_web/Aldiansyah`, branch `codex/portfolio-scroll-comic`.
- Web komik tersedia di `/`. Web klasik masih tersedia di `/?view=classic`, dirender dari `src/App.tsx`.
- Belum merge atau deploy. Jangan merge, push, reset, stash, switch branch, atau menghapus worktree tanpa persetujuan user. Cek `git status` sebelum bekerja. Perubahan komik masih belum di-commit.
- Data fakta berasal dari `src/data/portfolioData.ts`. Jangan mengarang biodata, pendidikan, proyek, tautan, atau sertifikat.
- Referensi Inkwell Scroll Comic ada di riwayat/attachment. User menginginkan panel tinta tangan, kertas krem, aksen oker, inset berborder, caption mesin tik, gerak kamera, scroll halaman biasa. Hindari gambar demo/Unsplash. Gunakan aset user.
- Pertahankan responsif, aksesibilitas, `prefers-reduced-motion`, dan performa. User pernah meminta blur halus saat lingkaran merah muncul. Uji jika menyentuh bagian itu.

## Yang sudah dibuat

1. `src/components/comic/ComicHero.tsx` dan `comic-hero.css`
   - Hero scroll sticky dengan panel jalan, inset tangan kiri, wajah kanan yang membesar, dan panel tebing.
   - Aset di `public/comic/hero/` dan `public/comic/cliff/`. Bulan memakai clip-path mengikuti siluet langit supaya berada di belakang tebing, gambar dasar tebing tampil langsung. Jangan mengembalikan overlay foreground hitam yang pernah menyebabkan laporan layar hitam.
   - Bulan mengecil sekitar 16%, inset kaki muncul sesudah bulan, lingkaran merah muncul sesudah kaki. Kamera mendekat, blur naik sampai 6px, lalu merah memenuhi layar.
   - Lenis diaktifkan lewat `useLenisSmoothScroll(true)`. Hook `src/hooks/useLenisSmoothScroll.ts` juga dipakai web klasik. Reduced motion memakai scroll native dan panel statis.
   - Foto asli referensi `hero_aldi.png`, `zoom_aldi.png`, `tangan_aldi.png`, `aldi_hihu.png`, `bulan_hihu.png`, `kaki_hihu.png` ada di Downloads jika masih tersedia. Aset WebP hasil pengolahan sudah di repo.
2. `ComicAbout.tsx` dan CSS di `comic-hero.css`
   - Setelah layar merah muncul bab Tentang Saya, foto kiriman user di `public/comic/profile/aldian-profile.webp`, biodata asli, pendidikan, pilihan Web/Backend/Data, tautan CV dan GitHub.
   - Panel teks bertransisi dengan fade, geser, dan reveal tinta. Foto klasik tidak diubah.
3. `ComicCaseStudies.tsx` dan `comic-cases.css`
   - Setelah Tentang Saya, halaman merah terkelupas diagonal dengan sisi balik kertas, titik halftone dan bayangan mengikuti scroll. Dibalik dengan scroll ke atas juga.
   - Studi Kasus berisi Noekarta, RPL Archive, Portal PKL dari data asli, screenshot lokal, detail dalam dialog native, Live Demo dan GitHub.
   - CTA proyek komik menuju `#projects` dan langsung ke daftar proyek.
   - Dialog menghentikan Lenis saat terbuka dan melanjutkannya saat ditutup.
4. `src/main.tsx` memilih komik atau klasik lewat query `view=classic`.
5. `docs/storyboard-komik.md` adalah storyboard awal. Implementasi aktual mengikuti permintaan bertahap setelah storyboard.

## Bagian berikutnya

User belum meminta implementasi bab lanjutan secara spesifik. Tunggu arahan berikutnya. Tech Stack, Aktivitas GitHub, Journey, Sertifikat, dan Kontak masih tersedia di versi klasik. Jika diminta, gunakan data/hooks/komponen lama yang relevan, termasuk kontribusi GitHub aktual dan gambar sertifikat asli. Jangan menambah data fiktif. Tidak perlu membuat ulang hero atau bab yang sudah ada.

## Verifikasi

- `npm run build` dan `npx tsc -b` untuk build dan TypeScript.
- `npx eslint src/components/comic/*.tsx src/hooks/useLenisSmoothScroll.ts src/main.tsx` untuk perubahan komik.
- `npm run lint` seluruh repo sebelumnya memiliki error lama pada komponen klasik. Laporkan jika masih ada, jangan menganggap semua lint lolos.
- Jalankan `npm run dev -- --host 127.0.0.1 --port 4185` bila port kosong. User sering menjalankan sendiri di 5174. Jangan matikan server user.
- Playwright sudah terpasang. Cek desktop 1440×900 dan mobile 375×812, scroll maju/mundur, screenshot titik transisi, klik pilihan keahlian dan dialog, Escape, serta reduced motion. Pastikan gambar complete/naturalWidth > 0.
- Pengujian terakhir mencakup build, TypeScript, lint file baru, screenshot transisi desktop/HP dan dialog pada kedua ukuran. Tidak ada pengujian di Brave langsung. Jika user melaporkan gambar hitam, periksa computed style dan loading di URL user.

## Catatan kerja

- CSS komik dibatasi dengan kelas `comic-`, `ink-`, `about-`, dan `case-`. Variabel warna diwariskan dari `.comic-page`.
- Gerak scroll diatur lewat rAF yang dijadwalkan ketika perlu dan IntersectionObserver. Jangan menambah loop animasi permanen baru. Hook Lenis yang sudah ada memakai rAF selama aktif.
- Gunakan aset WebP lokal, lazy loading di bawah fold, dan fallback reduced motion.
- Jangan mengklaim hasil visual sudah cocok tanpa memeriksa screenshot. Jangan menyentuh file user lain di Downloads.
