# Latihan Tim LKS Cyber Security 2026 — Incident Investigation Challenge

Repositori ini berisi materi latihan kolaboratif berbasis skenario nyata untuk persiapan seleksi **Cyber Security Practical Challenge Tingkat Kota Kediri 2026**.

## 📖 Latar Belakang Skenario
Sebuah organisasi melaporkan adanya aktivitas mencurigakan dan dugaan akses tidak sah pada layanan web internalnya. Sebagai tim *Incident Response*, kalian berdua diminta untuk memeriksa bukti digital yang telah diamankan, mengidentifikasi akar masalah pada aplikasi web maupun server Linux, serta merumuskan langkah perbaikan keamanan yang tepat.

## 👥 Pembagian Peran Tim
Kerjakan tantangan ini bersama-sama dengan membagi fokus sesuai empat bidang kompetensi lomba:

* **Siswa A — Infrastruktur & Investigasi**
  * Fokus: *Linux Server Security* & *Digital Forensic & Incident Investigation*
  * Tugas: Memeriksa file konfigurasi server (`bukti/server_config.txt`) dan menelusuri log aktivitas (`bukti/access_log.txt`) untuk menyusun kronologi insiden.
* **Siswa B — Aplikasi & Perbaikan**
  * Fokus: *Web Application Security* & *Security Remediation*
  * Tugas: Menganalisis kode aplikasi web (`bukti/app_sample.php`) untuk menemukan celah keamanan serta menyusun rekomendasi perbaikan dan langkah validasi keamanan.

*(Catatan: Meskipun memiliki fokus masing-masing, kalian wajib berdiskusi agar temuan dari log, konfigurasi, dan kode saling terhubung dalam satu laporan utuh.)*

## 📂 Struktur File
* `bukti/server_config.txt` — Potongan konfigurasi layanan server Linux.
* `bukti/access_log.txt` — Potongan catatan log akses server.
* `bukti/app_sample.php` — Potongan kode aplikasi web yang terdampak.
* `laporan/TEMPLATE_LAPORAN.md` — Kerangka laporan teknis yang wajib diisi.

## 🤖 Kebijakan Penggunaan AI
Kalian **diperbolehkan** menggunakan Artificial Intelligence (AI) sebagai alat bantu analisis, pencarian referensi, maupun penyusunan solusi. Namun, penilaian tetap berfokus pada:
1. Kemampuan memahami hasil yang diberikan AI.
2. Kemampuan memvalidasi kebenaran informasi dan solusi secara kritis.
3. Kemampuan menjelaskan dan mempertanggungjawabkan hasil pekerjaan secara mandiri saat wawancara teknis.

## ⏱️ Alur & Durasi Latihan
1. **Pengerjaan & Penyusunan Laporan (180 menit):** Diskusikan temuan dan isi `laporan/TEMPLATE_LAPORAN.md` (atau ekspor ke PDF).
2. **Wawancara Teknis (10–15 menit per siswa):** Sesi tanya jawab mengenai proses investigasi, alasan pengambilan keputusan, dan bagian mana saja yang dibantu oleh AI.
