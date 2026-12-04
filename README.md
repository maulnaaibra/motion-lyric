# `untuk_perempuan.ts` — Motion Lyric Studio (`motion-lyric`)

Visualisasi lirik interaktif **Payung Teduh — "Untuk Perempuan Yang Sedang Di Pelukan"** (`05:42` · `74.4 BPM` · `A Major` · Spotify ID `0urpBLpcm6DOGzs86rcKd8`) bergaya editor kode dengan **6-Direction 3D Action-Cam** dalam kanvas vertikal **9:16** (TikTok / Reels / Shorts), **16:9**, **1:1**, maupun **Full**.

- **Repositori GitHub**: [`https://github.com/maulnaaibra/motion-lyric`](https://github.com/maulnaaibra/motion-lyric)
- **File Virtual Showcase**: `untuk_perempuan.ts`

## Fitur Utama

- **6-Direction 3D Action-Cam**: Kamera 3D kontinu (`lerp` + spring) yang bergerak halus mengikuti pengetikan lirik kata per kata tanpa jeda atau terasa kaku.
- **Zero-White Neon Dark Stage**: 6 palet warna neon gelap (`cyan`, `crimson`, `amber`, `violet`, `emerald`, `magenta`) plus mode **Auto Mood (Story Arc)** tanpa teks putih polos.
- **Word-Level Sync & Multi-Segment Cut**:
  - **`Viral+Populer 1:31`** *(default)* — gabungan bagian *Sedang Cantik-Cantiknya* (`0:00–0:28`) + *Lalu Mataku & Reff* (`0:28–1:31`)
  - **`Populer 1:02`** — *Lalu Mataku* + *Reff: Di Malam Hari / Sedikit Cemas Banyak Rindunya*
  - **`Viral 0:27`** — *Tak Terasa Gelap Pun Jatuh* + *Sedang Cantik-Cantiknya*
  - **`Klimaks 1:10`** — *Double Reff Klimaks*
  - **`Full 5:42`** — keseluruhan lagu lengkap
- **Kontrol Sync Presisi**: Tombol geser timing **`Sync ±0.1s / ±0.5s`**, kalibrasi real-time **`🎯 Pas-in`**, speed playback (`0.75x`, `1.0x`, `1.25x`), dan **Lyric Lookup**.
- **Multi-Ratio & Export Ready**: Rasio `9:16`, `16:9`, `1:1`, `Full`, 3 mode tampilan (`Cinema Focus`, `IDE Script`, `Terminal`), ekspor video MP4/WebM langsung dari browser, ekspor `.LRC`, serta helper FFmpeg `.bat`.

## Struktur File

- `index.html` — Antarmuka studio 9:16, kontrol cut/rasio/tema, kontrol sync, dan modal ekspor video
- `style.css` — Stage perspektif 3D neon, efek glow, HUD studio, dan responsif layout
- `lyrics.js` — Data `LYRIC_TRACK`, `NEON_PALETTES`, preset `cuts`, `sections`, serta cue lirik kata per kata
- `app.js` — Mesin sinkronisasi audio multi-segmen, kamera 3D kontinu 6-arah, perekam kanvas, dan shortcut keyboard
- `PERBAIKI_SYNC_AUDIO.bat` — Konverter `.mp3` / `.mpeg` / `.wav` menjadi `audio_payung_sync.m4a` (AAC `+faststart`) via FFmpeg agar seek presisi
- `GABUNG_AUDIO_KE_MP4.bat` — Penggabung otomatis video hasil ekspor browser + audio sesuai cut menjadi MP4 (`1080×1920`) via FFmpeg
- `.gitignore` — Mengecualikan file media lokal (`*.m4a`, `*.mp3`, `*.mpeg`, `*.mp4`, `*.webm`, dll.) dari Git
- `README.md` — Dokumentasi proyek `motion-lyric`

## Cara Pakai Lokal (Windows)

1. Siapkan audio lagu secara lokal di folder proyek:
   - `audio_payung_viral_populer.m4a` untuk cut default **`Viral+Populer 1:31`**
   - `audio_payung_sync.m4a` untuk cut lain (`Populer 1:02`, `Viral 0:27`, `Klimaks 1:10`, `Full 5:42`), atau drag-and-drop file `.mp3` / `.mpeg` / `.wav` ke **`PERBAIKI_SYNC_AUDIO.bat`**.
   - Bisa juga memuat audio lokal langsung melalui tombol **Audio File** di antarmuka web.
2. Buka **`index.html`** di browser (Chrome / Brave / Edge).
3. Tekan `Space` untuk Play/Pause, `H` untuk menyembunyikan HUD saat merekam layar, atau klik **⬇ Simpan MP4** (gunakan **Salin Path Audio** jika memilih audio lokal untuk direkam bersama video, atau gabungkan lewat **`GABUNG_AUDIO_KE_MP4.bat`**).

*(File audio/video seperti `*.m4a`, `*.mp3`, `*.mpeg`, `*.mp4`, dan `*.webm` otomatis diabaikan oleh `.gitignore` sehingga tidak ikut terunggah ke GitHub.)*
