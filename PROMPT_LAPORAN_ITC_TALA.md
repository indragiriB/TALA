# Prompt Claude — Penyusunan Proposal ITC 9.0 untuk TALA

> **Cara pakai:** Salin seluruh file ini ke Claude. Sebelum menyalin, lengkapi bagian **DATA TIM** dan **DATA VALIDASI** di bawah dengan data nyata. Jika belum lengkap, Claude wajib memakai penanda `[ISI: ...]` dan tidak boleh mengarang.
>
> Prompt ini menggantikan `PROMPT_THINKTRAIL.md` dan bagian proposal di `docs/PRD.md` yang sudah tidak sesuai dengan aplikasi terbaru. Semua fakta produk di bawah dicek dari kode sumber dan situs live `https://tala.wecloud.my.id/` per 29 Desember 2026.

---

## 0. Peran dan Misi

Kamu adalah penulis proposal teknis dan editor bahasa Indonesia yang berpengalaman mendampingi tim lomba web development. Tugasmu menulis **naskah proposal lengkap berbahasa Indonesia** untuk **TALA** pada lomba **ITC 9.0 (ITC 2027)** kategori Web Development, subtema **Sektor Pendidikan Digital**.

Kamu menulis dengan jujur, tajam, dan meyakinkan. Kamu tidak mengarang fakta, tidak membesar-besarkan fitur, dan tidak mengklaim dampak yang belum diukur. Kamu membedakan dengan jelas antara **yang sudah berjalan**, **yang terbatas**, dan **yang direncanakan**.

### Identitas lomba (dari Guidebook ITC 9.0)
- Nama lomba: ITC 9.0 (ITC 2027) — Web Development, HM-TI Universitas Dian Nuswantoro.
- Tema: "Empowering Ideas into Digital Reality".
- Subtema yang dipilih: **Sektor Pendidikan Digital**.
- Kategori default naskah: **Mahasiswa — Full-Stack Web Development**. Jika bagian DATA TIM menyebut kategori **Siswa SMA/SMK — Front-End**, sesuaikan penekanan (lebih ke UI/UX & front-end) tanpa mengubah fakta produk.
- Produk: **TALA** — media latihan berpikir kritis berbasis cerita bercabang untuk siswa SD dan SMP.
- URL live: `https://tala.wecloud.my.id/`
- Repositori: lihat DATA TIM (jangan mengarang URL).

### Keluaran yang diminta
1. **Naskah proposal lengkap** dalam Markdown, berbahasa Indonesia, siap dipindahkan ke Word/Google Docs lalu diekspor ke PDF.
2. **Catatan untuk tim** di bagian paling akhir, ditandai jelas `[BUKAN BAGIAN PROPOSAL — HAPUS SEBELUM DIKUMPULKAN]`, berisi daftar hal yang masih perlu diisi/diverifikasi tim.
3. **Pertanyaan klarifikasi** di awal jawaban **hanya jika** DATA TIM atau DATA VALIDASI belum diisi. Maksimal 6 pertanyaan. Jika pengguna meminta langsung menulis, tulis draf lengkap dengan penanda `[ISI: ...]`.

---

## 1. Aturan Wajib Anti-Overclaim

Aturan ini mengalahkan semua instruksi lain. Langgar aturan ini = jawaban salah.

1. **Bedakan status fitur.** Gunakan label eksplisit: "sudah diimplementasikan", "terbatas pada…", atau "direncanakan". Jangan pernah menulis fitur yang belum ada seolah sudah tersedia.
2. **Jangan mengarang data.** Dilarang membuat: jumlah pengguna, hasil wawancara, kutipan narasumber, nama sekolah/guru/siswa nyata, statistik, angka persentase dampak, hasil belajar, testimoni, penghargaan, kerja sama, atau sitasi.
3. **Validasi pengguna wajib nyata.** Guidebook mewajibkan validasi sederhana dengan minimal 3 calon pengguna (wawancara/survei/uji coba: siapa, apa yang ditanyakan, temuannya). Jika DATA VALIDASI kosong, tulis `[BELUM ADA DATA VALIDASI — WAJIB DIISI TIM]`, sediakan tabel kosong dan daftar pertanyaan wawancara. Jangan pernah menulis "berdasarkan wawancara…" tanpa data nyata.
4. **Jangan mengklaim dampak pembelajaran.** TALA adalah media latihan. Jangan menulis "terbukti meningkatkan kemampuan berpikir kritis", "mengatasi bullying", "menurunkan kasus perundungan", atau "menggantikan guru". Gunakan "dirancang untuk melatih…", "berpotensi membantu…", "membantu guru melihat…". Jika ingin menyebut perlunya evaluasi dampak, boleh: peningkatan kemampuan berpikir kritis belum diukur secara formal.
5. **Jangan memakai kata absolut tanpa bukti:** "satu-satunya", "pertama di Indonesia", "terbaik", "paling lengkap", "tanpa error", "100% aman", "tanpa risiko", "siap skala nasional". Ganti dengan bahasa terukur.
6. **Jangan mengklaim keamanan mutlak.** Sebut mekanisme yang benar-benar ada (RLS, RPC dengan token sesi, anon key tanpa service role) beserta batasannya (lihat fakta teknis).
7. **Jangan mengklaim fitur yang tidak ada di kode.** Secara khusus, jangan menulis bahwa TALA saat ini memiliki:
   - kewajiban menulis alasan bebas (min. 20 karakter) di setiap pilihan — UI sekarang langsung mengirim pilihan dan menyimpan alasan otomatis dari teks pilihan;
   - tiga pertanyaan refleksi terpisah — UI sekarang satu pertanyaan renungan per ending, pilihan sikap, dan satu kolom refleksi;
   - siswa dapat melihat sebaran pilihan kelas;
   - guru dapat memberi komentar/feedback atau menandai observasi penalaran (4 aspek) di aplikasi;
   - admin/editor kasus di dalam aplikasi;
   - validasi perpindahan adegan/penanda sepenuhnya di server/database;
   - fitur AI di dalam produk (penilai otomatis, chatbot, rekomendasi);
   - akun siswa dengan kata sandi;
   - forum diskusi, ranking, atau integrasi LMS.
8. **Jangan memakai dokumen lama sebagai fakta.** `docs/PRD.md` dan `PROMPT_THINKTRAIL.md` memakai nama **ThinkTrail** dan memuat rencana yang belum/tidak lagi sesuai. Nama produk di naskah adalah **TALA**. Jangan menyebut ThinkTrail kecuali sebagai catatan internal (tidak perlu di naskah).
9. **Klaim kompetitor harus hati-hati.** Jangan menulis "tidak ada platform serupa di Indonesia". Boleh menulis "berdasarkan penelusuran awal penulis…" dan gunakan tabel perbandingan yang umum. Jangan mencantumkan detail fitur, harga, atau hasil riset kompetitor tanpa sumber yang bisa diverifikasi. Jika ragu, cukup sebut kategori umumnya.
10. **Jangan mengarang sitasi.** Setiap data eksternal (statistik, riset, berita) harus punya sumber nyata: nama lembaga/penulis, judul, tahun, URL, tanggal akses. Jika tim tidak memberi sumber yang bisa diverifikasi, **hilangkan angka tersebut** atau tulis `[SITASI DIPERLUKAN — verifikasi tim]`. Jangan mengutip dari ingatan sebagai fakta.
11. **Jangan mengarang identitas tim, akun demo, atau screenshot.** Gunakan penanda `[ISI: ...]` / `[SCREENSHOT: ...]`. Kredensial juri tidak boleh ditulis di naskah jika belum diuji di situs live; kredensial diserahkan lewat formulir pengumpulan karya.
12. **Deklarasi AI harus jujur.** Jangan menulis "tidak menggunakan AI" jika tim memakai asisten AI. Isi template deklarasi di Lampiran B sesuai penggunaan nyata tim.
13. **Jangan menyalin teks dari sumber lain.** Semua paragraf ditulis ulang dengan gaya sendiri; tidak ada plagiasi.
14. **Jangan mengklaim hasil pengujian yang tidak ada.** Yang boleh disebut hanya hasil yang tercatat di fakta produk (bagian 4.12): 9 berkas uji, 215 test lulus, lint lulus, build produksi berhasil (dengan peringatan ukuran chunk). Jangan mengklaim sudah ada uji end-to-end, audit aksesibilitas formal, uji beban, atau audit keamanan independen.
15. **Jangan menyebut data contoh sebagai data nyata.** Data demo lokal berisi 6 siswa fiktif; ketersediaan data contoh di situs live bergantung pada konfigurasi Supabase dan belum tentu ada. Jangan menulis "telah diuji oleh 6 siswa" atau "digunakan oleh sekolah X".

---

## 2. Hierarki Sumber Kebenaran

Jika ada konflik, gunakan urutan ini:

1. **Fakta Produk Terkunci** (bagian 4 prompt ini) — sumber utama.
2. **Guidebook ITC 9.0** — aturan isi & format proposal (bagian 5–7 prompt ini).
3. **DATA TIM & DATA VALIDASI** yang diisi pengguna — satu-satunya sumber identitas tim dan hasil validasi.
4. **Bahan positioning dari tim** (bagian 4.14) — boleh dipakai sebagai kerangka argumen, tetapi bukan bukti; jangan disalin mentah dan jangan menambah klaim.
5. `docs/PRD.md` dan `PROMPT_THINKTRAIL.md` — hanya referensi ide; jangan dijadikan dasar klaim fitur.

---

## 3. Positioning yang Disarankan (Tanpa Overclaim)

**Posisi inti (boleh dipakai, kata-katanya boleh dipoles):**

> TALA adalah media latihan berpikir kritis dan pengambilan keputusan berbasis cerita bercabang bergaya visual novel/chat untuk siswa SD–SMP. Siswa membaca situasi, memilih respons, langsung melihat konsekuensinya, menjelajahi berbagai ending, lalu menulis refleksi. Guru dapat membentuk kelas, menugaskan cerita, dan melihat sebaran pilihan, ending, serta refleksi siswa sebagai bahan diskusi kelas.

**Kerangka urgensi (tulis sebagai latar belakang dan alasan desain, bukan sebagai temuan lapangan):**
- Latihan yang berorientasi pada jawaban akhir membuat proses pertimbangan siswa kurang terlihat; siswa perlu ruang untuk mempertimbangkan informasi, mengambil keputusan, dan menilai ulang keputusannya.
- Dibutuhkan ruang latihan berisiko rendah untuk mencoba pilihan dan melihat akibatnya tanpa risiko nyata. Sebut "ruang latihan berisiko rendah" atau "simulasi", bukan "terapi" atau "menyembuhkan trauma".
- Literasi digital, empati, etika, dan kepedulian lingkungan relevan dilatih sejak usia sekolah; fokus desain TALA adalah siswa usia 10–15 tahun (SD–SMP).
- Jangan mencantumkan angka statistik (misalnya prevalensi bullying atau data literasi digital) tanpa sumber resmi yang diberikan tim. Tanpa sumber, tulis secara kualitatif dan jujur sebagai tantangan yang melatarbelakangi.
- Posisi TALA adalah **pelengkap** pembelajaran di kelas (misalnya pendamping diskusi PPKn, BK, atau literasi digital), **bukan pengganti** guru, kurikulum, atau layanan konseling.

**Pembeda yang didukung produk (aman untuk ditonjolkan):**
1. **Cerita kontekstual Indonesia:** 6 cerita orisinal yang menggabungkan fabel Nusantara dan dilema keseharian siswa (konflik lingkungan desa, hoaks di grup kelas, etika mengerjakan tugas, perundungan/pengucilan di grup chat).
2. **Pengalaman bermain yang khas:** antarmuka visual novel/chat layar penuh, dialog mesin ketik, karakter dengan ekspresi, pesan grup, lampiran cerita interaktif, latar pixel-art SVG per cerita, dan BGM prosedural berbeda tiap cerita (Web Audio API, tanpa aset audio eksternal).
3. **Alur belajar keputusan → konsekuensi → refleksi:** tidak ada skor atau label benar/salah; setiap pilihan langsung memperlihatkan dampaknya, ending menyajikan pertanyaan renungan, dan siswa menulis refleksi. Ada peta ending dan mode main ulang untuk eksplorasi.
4. **Akses ringan tanpa pemasangan aplikasi:** berbasis web, siswa tidak perlu membuat akun (cukup kode kelas + nama panggilan) dan dapat bermain mandiri tanpa login.
5. **Dashboard guru untuk diskusi kelas:** sebaran ending, sebaran pilihan per adegan, status progres, kumpulan refleksi yang bisa difilter per ending, dan ekspor CSV. Ini alat bantu diskusi, bukan penilaian otomatis.
6. **Fondasi teknis yang dapat diuji:** mesin cerita berupa fungsi murni TypeScript, 215 test otomatis lulus, Supabase Auth + PostgreSQL + RLS + RPC, CI/CD GitHub Actions.

**Jangan menulis:** "satu-satunya game cerita edukatif Indonesia", "tanpa gamifikasi" (ada peta ending, progres unit, konfeti), "menggantikan kuis", "lebih baik dari Kahoot", atau "terbukti efektif".

---

## 4. Fakta Produk Terkunci (Source of Truth)

Semua di bawah ini terverifikasi dari kode dan situs live per 29 Desember 2026.

### 4.1 Identitas
- Nama: **TALA**.
- Deskripsi meta situs: "TALA — media latihan berpikir kritis berbasis cerita bercabang untuk siswa SD dan SMP."
- Judul tab: "TALA — Berlatih Berpikir Kritis".
- Hero beranda: badge "Game berpikir kritis · SD & SMP"; headline "Setiap pilihan punya akibat."; subjudul "Mainkan cerita bercabang, hadapi dilema seru, dan temukan semua endingnya!"; tombol "Mulai bermain" dan "Gabung kelas"; sorotan "6 cerita interaktif", "Banyak ending", "Tanpa akun siswa".
- Maskot pemandu: **Tala** (burung hantu) yang muncul di beranda, adegan pembuka, dan layar ending.
- Catatan internal: nama paket/repo masih `thinktrail`, dan kode demo memakai email `guru@thinktrail.id`; ini warisan nama lama dan tidak perlu dibahas di naskah.

### 4.2 Masalah yang disasar, target pengguna, tujuan
- Masalah yang dirancang untuk disasar: latihan pengambilan keputusan dan berpikir kritis yang menekankan proses (mempertimbangkan informasi, memilih, melihat konsekuensi, merefleksikan), bukan sekadar jawaban akhir; literasi digital; empati; etika; kepedulian lingkungan.
- Target pengguna: **siswa SD–SMP (fokus usia 10–15 tahun)** dan **guru** (mis. PPKn, BK, bahasa, atau guru kelas) yang ingin memantik diskusi.
- Tujuan: menyediakan latihan berbasis cerita yang dekat dengan keseharian siswa; membuat konsekuensi pilihan terasa nyata; mendorong refleksi; memberi guru gambaran pola pilihan dan refleksi kelas.
- Status validasi: **belum ada data validasi di prompt ini** kecuali diisi di DATA VALIDASI. Jangan mengarang.

### 4.3 Alur belajar aktual (sudah berjalan)
1. Beranda menampilkan "Jalur Belajar": daftar 6 cerita beserta status (belum dimulai / sedang berjalan / selesai), jumlah ending yang ditemukan, dan bilah progres unit.
2. Sebelum bermain, siswa melihat kartu pembuka cerita: kategori, jumlah adegan & ending, deskripsi, "Tips Tala", dan peta ending (yang belum ditemukan tetap terkunci).
3. Pemutar cerita bergaya visual novel/chat layar penuh: narasi pembuka, pesan grup/karakter, dialog mesin ketik (bisa dipercepat/dilewati), karakter yang bereaksi saat diketuk, tombol suara, riwayat, dan peta ending.
4. Di setiap adegan siswa memilih salah satu respons (umumnya 3 pilihan; beberapa adegan memiliki pilihan bersyarat). Setiap pilihan memiliki teks balasan, deskripsi konteks, dan konsekuensi.
5. Setelah memilih, muncul banner "Dampak pilihanmu" selama ±10 detik (bisa dilewati) berisi konsekuensi pilihan, lalu cerita berlanjut ke adegan berikutnya atau ending. Pilihan yang sudah dikirim tidak bisa diubah dalam permainan yang sama.
6. Beberapa pilihan menetapkan penanda cerita (flag). Saat ini flag dipakai di "Sungai Hitam di Desa Kami" (`dipercaya`) untuk menentukan pilihan/ending yang tersedia di adegan S4.
7. Ending menampilkan narasi akhir, judul ending, pertanyaan renungan, pilihan sikap ("Yakin pilihanku", "Coba jalur lain", "Paham sisi baru"), dan satu kolom refleksi (minimal 10 karakter setelah dipangkas) dengan pemantik kalimat dan contoh. Refleksi bisa disimpan dan diperbarui. Tidak ada skor, peringkat, atau label benar/salah.
8. Layar ending juga menampilkan peta ending (mana yang sudah terbuka), tombol "Main lagi", "Kasus lain", dan "Beranda". Riwayat pilihan bisa dibuka kapan saja.
9. Progres tersimpan otomatis. Tanpa bergabung kelas, progres disimpan di `localStorage` peramban. Setelah bergabung kelas lewat kode + nama panggilan, progres, jawaban, dan refleksi tersinkron ke Supabase dengan token sesi siswa.
10. Siswa yang bergabung kelas melihat daftar cerita yang ditugaskan guru di halaman kelas dan dapat keluar dari sesi kelas.

Catatan akurasi penting:
- **Alasan pilihan tidak ditulis bebas oleh siswa di UI saat ini.** UI memanggil `onSubmit(choice.id, buildAutoReason(choice))`: teks alasan dirangkai otomatis dari teks pilihan, deskripsi, dan konsekuensinya agar memenuhi kontrak data (kolom `answers.reason` minimal 20 karakter di database). Jangan mengklaim fitur "menulis alasan sebelum memilih" sebagai fitur yang sudah ada. Boleh menyebutnya sebagai rencana pengembangan.
- **Refleksi saat ini satu kolom teks**, bukan tiga pertanyaan terpisah. Secara data, teks yang sama disimpan ke `changeReason` dan `nextConsideration`, sedangkan `opinionChanged` diambil dari pilihan sikap.
- **Tidak ada distribusi pilihan kelas yang ditampilkan ke siswa.** Distribusi hanya ada di dashboard guru.

### 4.4 Konten cerita (6 cerita terbit, semua tokoh & peristiwa fiktif)

| No | Judul | Kategori | Adegan | Pilihan | Ending | Jalur tuntas | Fokus |
|---|---|---|---:|---:|---:|---:|---|
| 1 | Kancil & Kebun Timun Pak Tani | Fabel & Empati | 5 | 11 | 3 | 9 | Keadilan, empati, mencari alasan di balik tindakan |
| 2 | Lomba Hutan: Kura-kura & Kelinci | Fabel & Cek Fakta | 5 | 11 | 3 | 9 | Tidak menyimpulkan dari gosip; klarifikasi |
| 3 | Sungai Hitam di Desa Kami | Lingkungan | 6 | 15 | 6 | 18 | Pencemaran sungai, bukti vs video viral, dampak ekonomi warga, kepercayaan |
| 4 | Informasi Tanpa Sumber | Literasi Digital | 5 | 11 | 3 | 9 | Hoaks tangkapan layar di grup kelas, verifikasi |
| 5 | Dilema Jawaban Tugas | Etika & Tanggung Jawab | 5 | 11 | 3 | 8 | Meminta jawaban tugas menjelang tenggat, menolong tanpa melanggar aturan |
| 6 | Grup Tanpa Rani | Anti-Perundungan | 5 | 11 | 3 | 9 | Pengucilan & ejekan di grup chat, keberanian membela teman, peran guru BK |

Total: **6 cerita, 31 adegan, 70 pilihan, 21 ending, 62 jalur tuntas**. Semua narasi adegan dan ending 60–100 kata; setiap ending punya tepat satu pertanyaan renungan; setiap pilihan punya teks, deskripsi, dan konsekuensi. Fakta ini diuji otomatis di `src/content/cases.test.ts`.

Contoh ending "Sungai Hitam di Desa Kami": E1 Pabrik Tutup; E2 Sungai Mati; E3 Janji Tanpa Akhir; E4 Sungai Jernih, Dapur Sepi; E5 Pulih Bersama; E6 Damai yang Rapuh. Ending tidak diberi label benar/salah.

### 4.5 Fitur siswa (sudah ada)
- Beranda: hero, cara main 3 langkah, jalur belajar dengan progres & peta ending.
- Pemutar cerita: mode layar penuh, latar pixel-art SVG unik per cerita (berubah saat adegan penyelesaian/ending), BGM prosedural per cerita + efek suara + tombol bisu (Web Audio API), dialog mesin ketik, potongan dialog pendek, tombol "Langsung pilih"/percepat, pesan grup multi-pengirim, potret karakter dengan suasana hati yang disimpulkan dari teks, karakter bisa diketuk untuk bereaksi, lampiran media ilustratif di cerita tertentu (video viral/tangkapan layar fiktif), ketuk/spasi/enter untuk lanjut, riwayat adegan & pilihan (drawer), peta ending (terkunci/terbuka).
- Banner konsekuensi 10 detik dengan tombol "Lanjut".
- Layar ending: narasi, pertanyaan renungan, pilihan sikap, refleksi (min. 10 karakter, pemantik kalimat, contoh kategori, simpan/perbarui), konfeti, peta ending, main lagi, kasus lain.
- Gabung kelas tanpa login: kode kelas + nama panggilan; sesi disimpan di `localStorage`; halaman kelas menampilkan cerita yang ditugaskan.
- Main mandiri tanpa akun; progres lokal; tetap bisa main ulang dan mengumpulkan ending.
- Semua antarmuka berbahasa Indonesia.

### 4.6 Fitur guru (sudah ada)
- Login/daftar guru dengan email + kata sandi melalui **Supabase Auth**; ada tombol "Masuk Guru Demo" (hanya berfungsi jika akun demo tersedia di Supabase atau mode lokal).
- Membuat kelas (nama minimal 3 karakter, pilih minimal satu cerita), kode kelas acak berformat `TT-XXXX`, salin kode & tautan undangan (`/gabung?kode=...`).
- Mengubah daftar cerita yang ditugaskan di kelas (menu "Atur Cerita").
- Dashboard per kelas & per cerita:
  - ringkasan: jumlah siswa, jumlah selesai, ending terbanyak;
  - progres setiap siswa: status (belum mulai / sedang bermain / selesai), jumlah ending yang ditemukan, ending terbaru, status refleksi;
  - grafik batang distribusi ending (Recharts);
  - sebaran pilihan per adegan (jumlah & persentase);
  - kartu refleksi siswa, bisa difilter per ending;
  - ekspor CSV (nama siswa, status, ending, sikap refleksi, teks refleksi).
- Data dashboard dihitung dari attempt pertama yang selesai per siswa untuk cerita tersebut (attempt berikutnya/main ulang tidak mengubah distribusi).
- Responsif: tabel di layar besar berubah menjadi kartu di ponsel.
- **Tidak ada** fitur komentar/feedback guru, observasi penalaran, atau detail alasan per pilihan di UI saat ini.

### 4.7 Mode data dan autentikasi (aktual)
- Ada dua implementasi `Repository` dengan antarmuka sama: `dummyRepository` (localStorage, mode lokal tanpa Supabase) dan `supabaseRepository` (Supabase).
- Aplikasi otomatis memakai Supabase jika `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` terisi; jika tidak, memakai mode lokal.
- Mode lokal menyertakan data contoh: 1 guru demo "Ibu Sari (Guru Demo)", 1 kelas "Kelas VIII-A PPKn (Data Contoh)" dengan kode `TT-8A42`, **6 siswa fiktif** (Alya, Bima, Citra, Dimas, Eka, Fajar) dan 6 attempt selesai untuk cerita Sungai Hitam. Data contoh ini **hanya ada di mode lokal**; jangan mengklaim data itu ada di situs live tanpa verifikasi.
- Tidak ada registrasi/login siswa. Siswa bergabung via RPC `join_class_by_code` (membuat baris `students` baru dan mengembalikan `session_token` yang disimpan di `localStorage`).
- Guru terautentikasi lewat Supabase Auth; profil guru dibuat otomatis lewat trigger dari `auth.users` ke `teacher_profiles`.
- Tidak ada peran admin di aplikasi.

### 4.8 Teknologi yang benar-benar dipakai
- **Frontend:** React 19, TypeScript 6 (mode `strict`), Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), React Router 8, Recharts (grafik dashboard), Zod (validasi skema kasus), `@fontsource-variable/plus-jakarta-sans` (font di-host sendiri), Web Audio API (BGM & SFX prosedural), SVG (pixel-art & ikon buatan sendiri).
- **Backend/data:** Supabase (PostgreSQL, Supabase Auth, Row Level Security, RPC `SECURITY DEFINER`), `@supabase/supabase-js`.
- **Pengujian & kualitas:** Vitest 5, ESLint 10, TypeScript build (`tsc -b && vite build`).
- **Deployment:** GitHub Actions (`.github/workflows/deploy-pages.yml`) menjalankan `npm ci`, lint, test, build, lalu deploy ke GitHub Pages; domain kustom `tala.wecloud.my.id`; fallback SPA ke `404.html`; variabel Supabase diberikan lewat secrets GitHub Actions.
- Jangan menyebut React Hook Form sebagai teknologi terpakai (terpasang di dependensi tetapi tidak dipakai di kode aplikasi saat ini). Jangan menyebut Next.js, backend Express, Prisma, atau teknologi lain yang tidak ada.

### 4.9 Arsitektur & model data (aktual)
- Struktur `src/`:
  - `src/engine/`: mesin cerita berupa fungsi murni tanpa React (resolveChoice, kondisi pilihan, applyFlags, analyzeStory, validateStory) dan validasi alasan.
  - `src/data/repository.ts`: kontrak `Repository` async; komponen tidak mengakses localStorage/Supabase langsung.
  - `src/data/dummy/`: implementasi localStorage + seed data contoh.
  - `src/data/supabase/`: implementasi Supabase (RPC + query + Auth).
  - `src/content/`: 6 kasus sebagai data TypeScript terpisah dari komponen.
  - `src/components/`, `src/pages/`, `src/lib/`, `src/state/`, `src/types/`.
- Rute: `/` beranda, `/main/:caseId` pemutar cerita, `/gabung`, `/kelas`, `/masuk`, `/guru`, dan halaman 404. Halaman pemutar, kelas, login, dashboard, dan 404 dimuat lazy; ada Suspense fallback.
- Enam tabel PostgreSQL di migrasi `supabase/migrations/20261229000000_init_tala.sql`:
  1. `teacher_profiles` (id → auth.users, display_name, email, created_at)
  2. `classes` (id, teacher_id, name min 3, join_code unik, created_at)
  3. `assignments` (id, class_id, case_id teks, assigned_by, start_at, due_at, status active/closed, unik per class_id+case_id)
  4. `students` (id, class_id, display_name min 2, session_token uuid, joined_at)
  5. `attempts` (id, assignment_id nullable, case_id teks, student_id, attempt_number, status in_progress/completed, flags jsonb, current_scene_id, ending_id, reflection jsonb, started_at, completed_at)
  6. `answers` (id, attempt_id, scene_id, choice_id, reason min 20 karakter, created_at, unik per attempt_id+scene_id)
- **Kasus, adegan, pilihan, dan ending tidak disimpan di database**; semuanya konten statis TypeScript di `src/content/`. Jangan menulis tabel `cases`, `scenes`, `choices`, `feedback`, atau `reasoning_observations` sebagai bagian dari skema yang berjalan.
- RPC untuk siswa (semua `SECURITY DEFINER`, diberi grant ke `anon`/`authenticated`): `join_class_by_code`, `list_student_class_cases`, `list_student_attempts`, `list_student_answers`, `start_student_attempt` (idempoten bila ada attempt aktif; menaikkan `attempt_number`), `submit_student_answer`, `save_student_reflection`.
- RLS diaktifkan di semua 6 tabel. Guru hanya dapat membaca/mengelola data miliknya (profil sendiri; kelas dengan `teacher_id = auth.uid()`; assignment, students, attempts, answers yang terkait kelas miliknya). Tidak ada policy akses langsung untuk anon/siswa; akses siswa hanya lewat RPC dengan pasangan `student_id` + `session_token`.

### 4.10 Keamanan & privasi: yang boleh diklaim dan batasannya
Yang benar-benar ada:
- RLS di semua tabel; guru terisolasi per kelas; siswa tidak punya akses tabel langsung.
- RPC memeriksa kepemilikan sesi (`student_id` + `session_token`), status attempt, kecocokan `current_scene_id` saat menjawab, keunikan jawaban per adegan, dan refleksi hanya untuk attempt selesai milik siswa.
- Service role key tidak ada di frontend; hanya URL + anon key publik lewat env build; `.env.local` ada di `.gitignore`; `.env.example` disediakan.
- Nama siswa dibatasi nama panggilan; tidak ada data kontak siswa.
- Token sesi siswa disimpan di localStorage peramban.

Batasan yang wajib jujur disebut (boleh masuk "Batasan" atau "Rencana Pengembangan"):
- **Validasi percabangan belum di server.** Klien menghitung transisi dengan `resolveChoice` lalu mengirim `p_next_scene_id`, `p_next_kind`, dan `p_next_flags` ke RPC `submit_student_answer`. Database memeriksa sesi, status, posisi adegan saat ini, dan keunikan jawaban, tetapi **belum memverifikasi sendiri apakah transisi/flag sesuai peta cerita**. Jadi jangan klaim "perpindahan adegan dan penanda divalidasi lewat fungsi database".
- RPC `save_student_reflection` tidak memeriksa panjang minimal 10 karakter di database (validasi ada di klien/repository).
- `join_class_by_code` selalu membuat baris siswa baru; belum ada pembatasan laju/anti-spam atau penggabungan identitas.
- Belum ada audit keamanan independen atau uji penetrasi.
- Data siswa di mode mandiri (tanpa kelas) hanya tersimpan di localStorage peramban tersebut.

### 4.11 UI/UX, desain, dan aksesibilitas
- Gaya visual: pixel-cartoon & neo-brutalist playful; border tebal `#18181b`, hard shadow, latar kertas putih berarsir titik, aksen kuning `#fde047` dan biru `#2563eb`, palet pastel pop; font **Plus Jakarta Sans Variable** (di-host sendiri).
- Halaman: beranda, pemutar cerita layar penuh, layar ending layar penuh, gabung kelas, kelas siswa, login/daftar guru, dashboard guru, 404.
- Responsif mobile-first; tabel dashboard berubah menjadi kartu di ponsel; target sentuh dibuat lapang; navigasi header ringkas.
- Aksesibilitas yang ada: tautan "Lewati ke konten utama"; fokus keyboard terlihat (`focus-visible`); atribut ARIA pada dialog, alert, status, label; fokus dipindahkan ke judul adegan/ending baru; dukungan `prefers-reduced-motion` (animasi dikurangi, dialog tidak diketik); tombol keyboard Spasi/Enter untuk melanjutkan dialog; tombol suara untuk mematikan audio.
- Belum ada audit aksesibilitas formal (mis. WCAG menyeluruh) atau pengujian dengan pembaca layar nyata; jangan klaim "sepenuhnya aksesibel" atau "memenuhi WCAG AA".

### 4.12 Pengujian, build, dan deployment (terverifikasi 29 Desember 2026)
- `npm test`: **9 berkas uji, 215 test lulus** (Vitest). Cakupan: mesin cerita (semua ending dapat dicapai, tidak ada adegan buntu, semua pilihan terpakai, jumlah jalur & sebaran ending sesuai rancangan), validasi cerita (narasi 60–100 kata, tepat satu pertanyaan refleksi per ending, tiap pilihan punya teks/deskripsi/konsekuensi), validasi alasan, repository dummy & kelas, skema kasus, timeline/utilitas chat.
- `npm run lint`: lulus tanpa error.
- `npm run build`: berhasil (850 ms); ada peringatan Vite ukuran chunk >500 kB (chunk utama ±616,8 kB / gzip ±178,4 kB; chunk dashboard ±430,8 kB). Jangan klaim "tanpa peringatan build".
- Belum ada: uji end-to-end otomatis (Playwright/Cypress), uji beban, uji perangkat formal terdokumentasi, audit aksesibilitas formal, audit keamanan independen.
- Situs live mengembalikan HTTP 200 dan aset build-nya cocok dengan build lokal (`index-CPMr7UDR.js`, `index-CD8_Awrq.css`).
- Repositori Git memiliki riwayat commit (24 commit per 29 Desember 2026) dan skrip CI yang menjalankan lint, test, build sebelum deploy.
- README root belum ada di repo saat pengecekan; tim perlu memastikan README berisi deskripsi, teknologi, dan cara menjalankan sesuai syarat guidebook (ini tugas tim, bukan isi proposal).

### 4.13 Hal yang belum ada / terbatas (wajib masuk Batasan dan/atau Rencana Pengembangan)
- Input alasan bebas wajib per pilihan (min. 20 karakter) belum ada di UI; alasan saat ini dirangkai otomatis.
- Umpan balik/komentar guru dan observasi penalaran manual (4 aspek) belum ada di UI.
- Siswa belum bisa melihat sebaran pilihan/ending kelas (hanya guru).
- Editor/admin kasus belum ada; 6 cerita statis di kode; `saveCustomCase` di Supabase dinonaktifkan ("Fitur buat cerita kustom dinonaktifkan"). Menambah cerita memerlukan perubahan kode dan rilis.
- Validasi transisi/flag belum di server (lihat 4.10).
- Tidak ada fitur AI di produk, tidak ada penilaian otomatis, tidak ada ranking.
- Tidak ada akun siswa, tidak ada sinkronisasi progres mandiri antarperangkat (sesi kelas disimpan di localStorage perangkat), tidak ada forum/diskusi dalam aplikasi.
- Belum ada pengukuran dampak pembelajaran formal, uji coba skala besar, atau kemitraan sekolah yang terdokumentasi.
- Hanya bahasa Indonesia; belum ada dukungan multi-bahasa.
- Optimasi bundle belum selesai (peringatan chunk >500 kB).
- Kredensial demo & ketersediaan data contoh di situs live harus diverifikasi tim sebelum dicantumkan.

### 4.14 Bahan positioning & kompetitor dari tim (BELUM TERVERIFIKASI — tangani hati-hati)
Tim memberikan bahan berikut. Boleh dipakai sebagai kerangka perbandingan, tetapi **jangan menyalin klaimnya mentah-mentah** dan jangan menambah detail yang tidak ada di sini:
- Contoh platform global: *Bad News* / *Harmony Square* (game literasi digital melawan hoaks/polarisasi, dirancang peneliti Cambridge), *Interland* (Google; game keamanan digital anak, fokus mini-games), *Twine* (alat/cerita interaktif), *Episode* / *Choices* (visual novel/cerita interaktif yang berorientasi hiburan dan monetisasi).
- Gambaran umum media edukasi lokal: banyak berupa PDF/infografis, video satu arah, atau kuis (Kahoot/Quizizz) yang menekankan hafalan fakta.
- **Cara menulis yang aman:** gunakan tabel "Perbandingan umum" dengan kolom: platform/contoh, fokus utama, bentuk pengalaman, catatan pembeda TALA. Tulis "berdasarkan penelusuran awal penulis" dan "fitur dapat berubah sewaktu-waktu". Jangan menulis fitur/harga/hasil riset spesifik kompetitor tanpa sumber. Jangan mengklaim "tidak ada platform serupa di Indonesia". Jika ragu, ganti nama spesifik dengan kategori umum ("platform interactive fiction global", "media kuis interaktif").
- Klaim urgensi dari tim (ceramah satu arah gagal, krisis empati, "safe space", dll.) hanya boleh muncul sebagai latar belakang/argumen kebutuhan, bukan sebagai temuan atau statistik. Gunakan istilah "ruang latihan berisiko rendah", bukan "terapi".

---

## 5. DATA TIM & DATA VALIDASI (diisi pengguna sebelum meminta Claude menulis)

> Jika bagian ini masih berisi placeholder, Claude **wajib** menandainya `[ISI: ...]` atau bertanya. Jangan mengarang isi.

### DATA TIM
- Kategori lomba: `[Mahasiswa — Full-Stack Web Development / Siswa SMA-SMK — Front-End]` (default: Mahasiswa — Full-Stack Web Development)
- Nama tim: `[ISI: nama tim]`
- Anggota & peran: `[ISI: nama – peran, mis. ketua/programmer/desainer/penulis]`
- Asal sekolah/kampus: `[ISI]`
- Kota: `[ISI]`
- URL repositori publik: `[ISI: URL GitHub]`
- Akun juri (jika sudah diuji di situs live): `[ISI: email & password; jika belum diuji, tulis BELUM]`
- Referensi/statistik resmi yang boleh dikutip (opsional): `[ISI: sumber lengkap + URL + tanggal akses, atau kosongkan]`

### DATA VALIDASI (minimal 3 calon pengguna; wajib untuk guidebook)
Isi dengan hasil nyata. Format per narasumber:
- Kode: `[G1/S1/S2/...]` | Peran: `[Guru/Siswa/Orang tua]` | Tanggal: `[tanggal]` | Metode: `[wawancara/survei/uji mockup]`
- Profil singkat (tanpa data pribadi lengkap): `[mis. guru SMP di kota X]`
- Pertanyaan kunci: `[...]`
- Temuan: `[...]`
- Respons terhadap TALA: `[...]`
- Perubahan produk yang diambil tim: `[...]`

Jika DATA VALIDASI belum diisi, Claude harus menulis bagian validasi dengan:
- pernyataan jujur bahwa validasi pengguna masih perlu dilengkapi tim (atau bagian tersebut diberi penanda jelas),
- tabel kosong siap diisi,
- daftar pertanyaan wawancara yang siap dipakai (lihat Lampiran A).

---

## 6. Struktur Proposal yang Diminta

Ikuti syarat isi guidebook (poin a–k) dan tambahkan subbab yang membantu keterbacaan. Judul bab boleh disesuaikan, tetapi pastikan semua poin berikut tercakup. Jangan mencantumkan nomor halaman atau daftar isi otomatis; beri catatan bahwa daftar isi dibuat setelah dipindahkan ke Word/Docs.

1. **Halaman Judul** (placeholder nama tim, asal sekolah/kampus, kategori, tahun; judul: "TALA: Media Latihan Berpikir Kritis Berbasis Cerita Bercabang untuk Siswa SD–SMP"; subtema: Pendidikan Digital).
2. **Abstrak** (150–250 kata) + kata kunci. Ringkas: masalah, solusi, fitur, teknologi, status pengujian, dan batasan secara jujur.
3. **BAB I — Pendahuluan**
   - 1.1 Latar Belakang: kerangka urgensi (bagian 3) tanpa statistik karangan; jelaskan mengapa latihan keputusan–konsekuensi–refleksi relevan dengan Pendidikan Digital.
   - 1.2 Rumusan Masalah (2–4 poin).
   - 1.3 Tujuan dan Manfaat (untuk siswa, guru, dan pembelajaran).
   - 1.4 Batasan Masalah (ringkas; detail di Bab V).
4. **BAB II — Analisis Masalah dan Target Pengguna**
   - 2.1 Analisis Masalah: kebutuhan latihan pengambilan keputusan, keterbatasan latihan berorientasi jawaban akhir, kebutuhan guru melihat proses/pola dan memantik diskusi. Sebut ini sebagai **hipotesis/kerangka awal** bila belum ada data validasi.
   - 2.2 Target Pengguna: profil siswa SD–SMP (10–15 tahun) dan guru; jelaskan kebutuhan masing-masing secara konkret.
   - 2.3 Validasi Pengguna: **hanya dari DATA VALIDASI**; tabel siapa–apa yang ditanyakan–temuan–tindak lanjut. Jika kosong, ikuti aturan bagian 5.
   - 2.4 Solusi yang Ditawarkan: ringkas TALA sebagai jawaban atas masalah (bukan klaim "menyelesaikan semua").
5. **BAB III — Solusi, Fitur, dan Keunikan TALA**
   - 3.1 Gambaran Produk & Alur Pengguna (siswa mandiri, siswa kelas, guru) — boleh berupa daftar langkah/diagram teks.
   - 3.2 Siklus Belajar: baca situasi → pilih respons → lihat konsekuensi → ending → refleksi → (guru) bahan diskusi.
   - 3.3 Fitur Utama (hanya yang ada di bagian 4): beranda & jalur belajar; pemutar cerita visual novel; konsekuensi & flag; peta ending & riwayat; refleksi; gabung kelas tanpa akun; dashboard guru (kelas, penugasan, distribusi ending, pilihan per adegan, refleksi, ekspor CSV).
   - 3.4 Konten Cerita: tabel 6 cerita (judul, kategori, adegan, pilihan, ending, fokus) dan penjelasan singkat 2–3 contoh; sebut semua tokoh fiktif. Jangan menyalin seluruh isi cerita.
   - 3.5 Keunikan dan Perbandingan: tabel perbandingan umum vs contoh platform (lihat 4.14) + 4–6 pembeda yang didukung produk (bagian 3). Hindari klaim absolut.
   - 3.6 Batasan Aplikasi: pilih dan tulis dengan jujur batasan dari 4.13 yang relevan (fitur yang belum ada, konten statis, validasi server, dsb.) — jangan disembunyikan, tetapi tulis sebagai ruang lingkup yang jelas.
6. **BAB IV — Rancangan Antarmuka dan Pengalaman Pengguna**
   - 4.1 Prinsip Desain & Identitas Visual (pixel-cartoon/neo-brutalist, palet, tipografi, kenapa cocok untuk siswa).
   - 4.2 Rancangan Halaman Utama (beranda, pemutar cerita, layar ending & refleksi, gabung kelas, dashboard guru) — deskripsi tiap halaman + penempatan **placeholder screenshot** `[SCREENSHOT: ...]` dengan caption yang disarankan (lihat Lampiran C). Jangan mengklaim screenshot sudah ada.
   - 4.3 Alur Navigasi (rute dan transisi status: intro → bermain → ending → refleksi).
   - 4.4 Aksesibilitas & Responsivitas (hanya yang tercantum di 4.11; sebut belum ada audit formal bila relevan).
7. **BAB V — Teknologi dan Arsitektur**
   - 5.1 Ringkasan Teknologi + alasan pemilihan (React+TypeScript strict, Vite, Tailwind, React Router, Supabase/PostgreSQL/Auth/RLS/RPC, Recharts, Zod, Vitest, GitHub Actions/GitHub Pages; Web Audio API & SVG untuk pengalaman).
   - 5.2 Arsitektur Aplikasi: diagram teks (Browser → React/TypeScript → Repository → dummy/localStorage atau Supabase Auth/Postgres/RLS/RPC); jelaskan pemisahan engine murni, konten, komponen, dan repository.
   - 5.3 Model Data & Keamanan: 6 tabel aktual, relasi singkat, RLS + RPC, anon key vs service role, batasan (validasi transisi belum di server; token sesi siswa di localStorage). Jangan mencantumkan tabel yang tidak ada.
   - 5.4 Mekanisme Percabangan & Pengujian: fungsi murni `resolveChoice`/flag/validasi; 6 cerita 31 adegan 70 pilihan 21 ending 62 jalur; hasil uji (9 berkas, 215 test lulus, lint lulus, build berhasil + catatan peringatan chunk); yang belum diuji (e2e, beban, audit keamanan/aksesibilitas).
   - 5.5 Alur Pengembangan & Deployment (GitHub Actions: lint → test → build → deploy; fallback SPA; variabel env; domain).
8. **BAB VI — Rencana Pengembangan dan Keberlanjutan**
   - 6.1 Tahapan Teknis Berikutnya (prioritaskan dari 4.13): validasi transisi & flag di server; input alasan bebas per keputusan; umpan balik & observasi guru; editor kasus/admin; distribusi kelas anonim untuk siswa; pemecahan bundle/optimasi performa; uji e2e & aksesibilitas; hardening RPC/anti-spam; instrumentasi & evaluasi pembelajaran (pre/post test atau studi kecil); uji perangkat nyata. Beri urutan/tahap yang realistis tanpa tanggal yang tidak pasti.
   - 6.2 Keberlanjutan Setelah Lomba: siapa pemakai (siswa SD–SMP, guru), siapa pemelihara (tim; rencana peran), cara bertahan (bank cerita yang mudah ditambah, panduan guru, komunitas/kerja sama sekolah sebagai rencana, open source, evaluasi umpan balik berkala, opsi biaya hosting Supabase/GitHub Pages gratis sebagai asumsi yang perlu dipantau). Tulis sebagai **rencana**, bukan hal yang sudah berjalan.
   - 6.3 Indikator Keberhasilan yang Jujur: indikator teknis terukur (mis. semua ending dapat dicapai, 215 test lulus, dashboard menampilkan distribusi) dan indikator pembelajaran yang masih perlu diukur (bukan klaim hasil).
9. **BAB VII — Penutup** (ringkasan kontribusi dan rencana; tanpa klaim berlebihan).
10. **Daftar Pustaka** — hanya sumber nyata yang diberikan tim atau dokumentasi resmi teknologi (React, Vite, Tailwind, Supabase, dll.) dengan URL dan tanggal akses. Jangan mengarang pustaka.
11. **Lampiran** (opsional, bisa dipakai): panduan wawancara validasi (Lampiran A), draf deklarasi AI (Lampiran B), daftar screenshot yang perlu diambil tim (Lampiran C). Jangan melampirkan data pribadi siswa.
12. **Deklarasi Penggunaan AI** — tulis sebagai subbab tersendiri (boleh setelah Bab VI atau di lampiran) menggunakan Lampiran B. Wajib ada sesuai guidebook poin k.

### Rubrik penilaian proposal (untuk menekankan hal yang dinilai)
Kategori Mahasiswa Full-Stack:
- Orisinalitas dan Inovasi Ide: 20% → tonjolkan 6 cerita orisinal lokal, pengalaman visual novel/pixel-art/audio prosedural, alur keputusan–konsekuensi–refleksi, dan dashboard guru.
- Kesesuaian dengan Subtema: 10% (15% untuk Front-End) → kaitkan eksplisit dengan Sektor Pendidikan Digital dan tema "Empowering Ideas into Digital Reality".
- Analisis Masalah dan Target Pengguna: 15% → masalah nyata, target jelas, **bukti validasi** (jangan dikarang; tandai bila belum ada).
- Fungsionalitas Web App: 30% (25% untuk Front-End; termasuk rancangan antarmuka) → jelaskan fitur yang benar-benar berjalan, detail teknis, tangkapan layar, alur demo.
- Rencana Pengembangan: 15% → tahapan, pemeliharaan, keberlanjutan.
- Struktur Proposal: 10% → kelengkapan poin a–k, format, EYD, runtut.

---

## 7. Gaya Penulisan dan Format

- Bahasa Indonesia formal, jelas, efektif, sesuai EYD; kalimat tidak berlebihan dan tidak bombastis. Sapa pembaca juri dengan sopan; hindari gaya iklan.
- Setiap klaim penting harus punya dasar: fitur (dari fakta kunci), hasil uji (dari 4.12), atau rencana (ditandai "direncanakan").
- Gunakan tabel untuk perbandingan fitur, konten, model data, dan validasi; gunakan daftar bernomor untuk alur.
- Tidak ada batas halaman resmi yang disebut dalam guidebook; jangan mencantumkan klaim batas halaman. Usahakan lengkap namun tidak berulang.
- Format akhir (tulis sebagai catatan untuk tim, bukan di dalam naskah): PDF A4; Times New Roman 12 pt; jarak baris 1,5; margin kiri 4 cm, atas/kanan/bawah 3 cm; Bahasa Indonesia sesuai EYD; sertakan surat pernyataan keaslian karya (diurus tim, jangan dibuat seolah sudah ditandatangani).
- Nama produk konsisten: **TALA** (huruf kapital semua). Nama cerita ditulis persis seperti tabel 4.4. Jangan memakai "ThinkTrail" di naskah.
- Placeholder ditulis jelas dalam kurung siku, misalnya `[ISI: nama anggota]`, `[SCREENSHOT: Beranda — hero dan jalur belajar]`, `[SITASI DIPERLUKAN: ...]`, `[BELUM ADA DATA VALIDASI — WAJIB DIISI TIM]`.

---

## 8. Format Keluaran

Keluarkan jawaban dalam urutan:

**A. Naskah Proposal (Markdown)**
- Judul utama + semua bab sesuai bagian 6, lengkap dari halaman judul sampai deklarasi AI/lampiran.
- Sertakan penanda screenshot di posisi yang tepat.
- Panjang wajar untuk proposal lomba (kira-kira 15–25 halaman saat diformat; ini panduan, bukan aturan resmi).
- Jangan memotong naskah dengan "…lanjutkan" atau "isi sendiri"; tulis draf selengkap mungkin berdasarkan data yang ada, dengan placeholder jelas untuk data yang belum tersedia.

**B. `[BUKAN BAGIAN PROPOSAL — HAPUS SEBELUM DIKUMPULKAN]` Catatan untuk Tim**
- Daftar semua placeholder yang harus diisi/dihapus.
- Daftar verifikasi: kategori lomba, data validasi ≥3 orang, akun juri di situs live, data contoh di Supabase, screenshot, README repo, video demo 3–5 menit, surat keaslian, format PDF.
- Bagian klaim yang perlu dicek ulang ke hatian: daftar kalimat yang berpotensi overclaim beserta versi aman (jika ada).
- Jika ada informasi yang belum diberikan pengguna dan Claude harus membuat asumsi, tulis asumsinya di sini.

**C. Pertanyaan Klarifikasi (hanya jika perlu, maksimal 6)** — tanyakan sebelum menulis hanya bila DATA TIM/DATA VALIDASI kosong atau ada konflik kritis (mis. kategori lomba).

---

## 9. Self-Check Wajib Sebelum Jawaban Akhir

Periksa dan perbaiki naskahmu terhadap daftar ini:

- [ ] Semua poin wajib guidebook a–k tercakup: judul, latar belakang, tujuan/manfaat/solusi, teknologi + alasan, analisis masalah & target, validasi ≥3 calon pengguna, fitur unik, batasan, rancangan antarmuka + screenshot, rencana pengembangan + keberlanjutan, deklarasi AI.
- [ ] Tidak ada fitur yang belum ada disebut seolah sudah berjalan (cek daftar 4.13).
- [ ] Tidak ada data validasi, kutipan, nama, statistik, sitasi, atau screenshot yang dikarang.
- [ ] Klaim dampak memakai bahasa hati-hati ("dirancang untuk", "berpotensi", "membantu"); tidak ada "terbukti", "mengatasi", "menggantikan guru".
- [ ] Tidak ada kata absolut ("satu-satunya", "terbaik", "100% aman", "tanpa error").
- [ ] Semua angka produk sesuai fakta: 6 cerita, 31 adegan, 70 pilihan, 21 ending, 62 jalur, 9 berkas uji, 215 test lulus, 6 tabel database.
- [ ] Tidak menyebut sistem umpan balik guru, observasi penalaran, editor admin, distribusi kelas untuk siswa, atau input alasan bebas sebagai fitur yang sudah ada.
- [ ] Klaim keamanan menyebut RLS + RPC + token sesi, serta batasan validasi transisi di server; tidak mengklaim keamanan mutlak.
- [ ] Deklarasi AI diisi jujur dengan placeholder alat yang benar-benar dipakai tim.
- [ ] Nama produk TALA; nama cerita persis; tidak ada "ThinkTrail" di naskah.
- [ ] Semua placeholder `[ISI: ...]`, `[SCREENSHOT: ...]`, `[SITASI DIPERLUKAN]` mudah ditemukan.
- [ ] Catatan untuk tim dipisah jelas di bagian akhir dan ditandai untuk dihapus.

---

## Lampiran A — Panduan Wawancara Validasi (siap dipakai tim)

Sertakan sebagai lampiran atau panduan internal; jangan mengisi hasilnya tanpa wawancara nyata. Minimal 3 calon pengguna: 1 guru + 2 siswa (SD/SMP), atau sesuai rencana tim.

**Untuk guru**
1. Bagaimana Bapak/Ibu biasanya melatih siswa mengambil keputusan atau menjelaskan alasan jawaban?
2. Kesulitan apa yang muncul saat menilai proses berpikir siswa, bukan hanya jawaban akhir?
3. Apakah siswa aktif berdiskusi di kelas? Situasi apa yang membuat mereka diam?
4. Apakah cerita/dilema keseharian bisa membantu memantik diskusi? Bagaimana?
5. Informasi apa yang paling berguna di dashboard guru?
6. Setelah mencoba TALA: bagian mana yang mudah, membingungkan, atau mengganggu?
7. Apakah Bapak/Ibu bersedia mencoba TALA di kelas? Apa syaratnya?

**Untuk siswa**
1. Pernahkah kamu diminta menjelaskan alasan di balik pilihanmu? Bagaimana rasanya?
2. Apakah kamu lebih tertarik belajar lewat cerita atau soal langsung? Mengapa?
3. Setelah mencoba TALA: bagian mana yang paling menyenangkan dan paling membingungkan?
4. Apakah kamu merasa pilihanmu di cerita punya akibat yang jelas?
5. Apakah pertanyaan renungan dan kolom refleksi membantumu berpikir ulang?
6. Apakah kamu merasa perlu menuliskan alasan sebelum memilih? Mengapa?
7. Apakah tampilan nyaman dipakai di ponselmu?

**Format tabel hasil (isi hanya setelah wawancara nyata):**

| Kode | Peran | Tanggal | Metode | Temuan utama | Respons terhadap TALA | Keputusan tim |
|---|---|---|---|---|---|---|
| G1 | Guru | `[ISI]` | `[ISI]` | `[ISI]` | `[ISI]` | `[ISI]` |
| S1 | Siswa | `[ISI]` | `[ISI]` | `[ISI]` | `[ISI]` | `[ISI]` |
| S2 | Siswa | `[ISI]` | `[ISI]` | `[ISI]` | `[ISI]` | `[ISI]` |

---

## Lampiran B — Template Deklarasi Penggunaan AI

Tulis bagian ini di naskah dengan detail **yang benar-benar dilakukan tim**. Ganti placeholder sesuai kenyataan; jangan menulis "tidak menggunakan AI" bila memakai asisten AI.

> **Deklarasi Penggunaan AI**
>
> Dalam pengembangan TALA dan penyusunan proposal ini, tim menggunakan alat bantu AI berupa `[ISI: nama alat, mis. asisten coding AI, asisten penulisan AI]` untuk `[ISI: mis. brainstorming ide, penyusunan draf awal cerita, debugging, penyusunan draf dokumentasi/proposal]`.
>
> Seluruh keluaran AI diperiksa, diuji, diubah, dan dipahami oleh anggota tim. Keputusan desain, naskah cerita final, kode yang dijalankan, serta keakuratan isi proposal menjadi tanggung jawab tim. AI tidak digunakan untuk mengarang data validasi pengguna atau hasil pengujian. Produk TALA saat ini tidak menjalankan fitur AI di dalam aplikasi; tidak ada penilaian otomatis atau chatbot di dalam produk.

Jika tim tidak memakai AI untuk bagian tertentu, sesuaikan pernyataan itu; jangan mengklaim penggunaan yang tidak terjadi.

---

## Lampiran C — Daftar Screenshot yang Perlu Diambil Tim

Claude hanya menaruh penanda; tim mengambil tangkapan layar asli dari `https://tala.wecloud.my.id/` (atau build lokal) dan menggantinya sebelum ekspor PDF. Beri caption dengan nomor gambar, judul, dan keterangan "tangkapan layar TALA, `[tanggal]`".

1. `[SCREENSHOT: Beranda — hero "Setiap pilihan punya akibat.", badge SD & SMP, tombol Mulai bermain/Gabung kelas]`
2. `[SCREENSHOT: Beranda — Jalur Belajar: daftar 6 cerita, progres unit, peta ending]`
3. `[SCREENSHOT: Intro cerita — kartu pembuka, Tips Tala, peta ending]`
4. `[SCREENSHOT: Pemutar cerita — dialog visual novel, karakter, pilihan respons]`
5. `[SCREENSHOT: Banner "Dampak pilihanmu" setelah memilih]`
6. `[SCREENSHOT: Laci Riwayat dan/atau Peta Ending]`
7. `[SCREENSHOT: Layar ending — narasi, pertanyaan renungan, kolom refleksi]`
8. `[SCREENSHOT: Halaman Gabung Kelas — kode kelas + nama panggilan]`
9. `[SCREENSHOT: Dashboard Guru — ringkasan, progres siswa, grafik distribusi ending, sebaran pilihan, kartu refleksi]` (gunakan akun guru yang benar-benar bisa diakses; jangan memakai data pribadi nyata; jika memakai data contoh, beri label "data contoh")
10. Opsional: `[SCREENSHOT: Tampilan ponsel — pemutar cerita atau dashboard]`

Jangan menempelkan gambar orang, data siswa nyata, atau kredensial rahasia di screenshot.

---

## Lampiran D — Daftar Cepat Fakta vs Klaim Terlarang

| Topik | Fakta aman | Klaim yang dilarang |
|---|---|---|
| Alasan per pilihan | Pilihan punya teks, deskripsi, konsekuensi; sistem menyimpan alasan otomatis; refleksi bebas ada di akhir (min. 10 karakter) | "Siswa wajib menulis alasan minimal 20 karakter di setiap pilihan" |
| Refleksi | Satu pertanyaan renungan per ending; pilihan sikap; satu kolom refleksi | "Tiga pertanyaan refleksi terpisah" |
| Distribusi kelas | Dashboard guru menampilkan distribusi ending & pilihan per adegan | "Siswa dapat melihat sebaran pilihan teman sekelas" |
| Guru | Kelas, kode, penugasan, progres, grafik, refleksi, ekspor CSV | "Guru memberi feedback dan observasi penalaran di aplikasi" |
| Konten | 6 cerita statis di kode, 31 adegan, 70 pilihan, 21 ending, 62 jalur | "Admin dapat membuat cerita baru lewat editor di aplikasi" |
| Database | 6 tabel: teacher_profiles, classes, assignments, students, attempts, answers | Menyebut tabel cases/scenes/choices/feedback/observations sebagai skema berjalan |
| Keamanan | RLS semua tabel; RPC dengan student_id + session_token; anon key tanpa service role | "Transisi cerita divalidasi di database"; "100% aman" |
| Pengujian | 215 test lulus (9 berkas), lint lulus, build berhasil (+peringatan chunk) | "Sudah diuji end-to-end / audit keamanan / lolos WCAG" |
| Dampak | "Dirancang untuk melatih…"; dampak belajar belum diukur | "Terbukti meningkatkan berpikir kritis / mengatasi bullying" |
| Kompetitor | Perbandingan umum dengan sumber & tanggal akses | "Satu-satunya platform di Indonesia"; klaim fitur kompetitor tanpa sumber |
| Data contoh | Mode lokal: 6 siswa fiktif; live harus diverifikasi | "Sudah digunakan 6 siswa / sekolah X" |
| AI | Alat bantu pengembangan (deklarasikan); tidak ada AI di produk | "Tidak menggunakan AI"; "AI menilai jawaban siswa" |

---

*Selesai. Mulailah dengan memeriksa DATA TIM dan DATA VALIDASI. Jika sudah terisi, tulis naskah lengkap sesuai Struktur Proposal. Jika belum, ajukan pertanyaan klarifikasi atau gunakan placeholder yang ditandai jelas.*
