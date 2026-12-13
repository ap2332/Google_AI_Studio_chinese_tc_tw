# Antarmuka Bahasa Tionghoa untuk Google AI Studio

[English / All languages](README.md)

Skrip pengguna untuk Google AI Studio versi web dengan dukungan bahasa Tionghoa tradisional (Taiwan) dan aksara sederhana (Tiongkok). Kompatibel dengan [Tampermonkey](https://www.tampermonkey.net/) dan [Violentmonkey](https://violentmonkey.github.io/).

## Memasang dan mengganti bahasa

1. Pasang salah satu pengelola skrip, buka [Pasang skrip](https://raw.githubusercontent.com/ap2332/Google_AI_Studio_chinese_tc_tw/main/google-ai-studio-zh.user.js), lalu konfirmasikan pemasangan.
2. Buka [Google AI Studio](https://aistudio.google.com/). Muat ulang tab yang sudah terbuka setelah pemasangan pertama.
3. Di menu ekstensi pengelola skrip, pilih **繁體中文（台灣）** (tradisional), **简体中文（中国）** (sederhana), atau **原始介面 / 原始界面** (antarmuka asli). Pilihan awal adalah Tionghoa tradisional (Taiwan). Perubahan langsung berlaku dan disimpan untuk penggunaan berikutnya.

## Cakupan terjemahan

Mencakup label umum pada beranda, navigasi, ruang uji dan pemilih model, pengaturan eksekusi, dialog upgrade, riwayat, halaman pembangunan, aplikasi, kunci API, serta batas laju. Kamus lokal menerjemahkan antarmuka tanpa mengubah prompt, jawaban model, isi editor, atau kode. Isi artikel dokumentasi Google dan teks yang tidak tercantum dalam kamus tetap dalam bahasa aslinya. Skrip tidak mengirim permintaan jaringan.

Untuk terjemahan yang hilang atau kurang tepat, cantumkan jalur halaman dan teks asli antarmuka di Issues.

## Pembuat dan lisensi

Dibuat oleh ap2332 bersama Codex. Proyek ini memuat kode dan terjemahan buatan AI. Sejak v1.0.2, proyek menggunakan Apache 2.0 dengan izin tambahan No Attribution. Lihat [LICENSE.md](LICENSE.md) untuk ketentuan lengkap.
