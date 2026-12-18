# Latihan LKS Cyber Security 2026 — Portal Nusantara FinTech

Repositori ini berisi lingkungan simulasi berbasis web untuk latihan persiapan **LKS Cyber Security 2026** secara beregu (2 siswa). Fokus utama latihan ini adalah **Web Application Security**, analisis log (**Incident Response**), dan penyusunan rencana perbaikan (**Security Remediation**).

---

## 🎯 Skenario Latihan
**PT Nusantara FinTech Solusi** menggunakan portal keuangan internal untuk mengelola operasional staf, pemantauan sistem oleh administrator, dan konfigurasi inti oleh superadmin. Tim keamanan menduga terdapat celah kontrol akses serta aktivitas mencurigakan di dalam portal tersebut.
**Tautan Portal Target:** [https://hacklow.github.io/Simulasi_Cysec_LKS/] 

**Tugas Tim Anda:**
1. Mengidentifikasi kerentanan pada autentikasi dan kontrol akses portal.
2. Menganalisis riwayat log aktivitas pada dashboard **Admin** untuk menyusun kronologi ancaman.
3. Menemukan **2 *flag*** berformat `LKS26{...}` yang tersembunyi di dalam sistem sebagai bukti investigasi.
4. Menyusun laporan teknis berisi bukti temuan, analisis risiko, dan rekomendasi perbaikan arsitektur.

---

## 👥 Pembagian Peran Tim

| Peran | Fokus Utama |
| :--- | :--- |
| **Siswa A** *(Reconnaissance & Log Analysis)* | Memetakan halaman publik (Beranda, Profil, Layanan), memantau riwayat & aliran *live log* tiap 3 detik pada dashboard Admin, serta menganalisis anomali/IP mencurigakan. |
| **Siswa B** *(Web Security & Remediation)* | Mengaudit perilaku aplikasi web di sisi browser (*DevTools*), memeriksa pemisahan hak akses antar peran (**User, Admin, Superadmin**), dan merancang rekomendasi perbaikan sisi server (*server-side*). |

*(Kedua siswa wajib berdiskusi dan menyatukan temuan dalam satu laporan tim.)*

---

## ⏱️ Alur & Alokasi Waktu

1. **Pengarahan & Persiapan (15 Menit)**  
   Membuka tautan portal Nusantara FinTech, menyepakati pembagian peran, dan menyiapkan file laporan.
2. **Investigasi & Penyusunan Laporan (180 Menit)**  
   - **Eksplorasi (±60 menit):** Mencari celah, mengakses peran terkait, mengumpulkan tangkapan layar bukti, dan menemukan kedua *flag*.
   - **Sinkronisasi Tim (±45 menit):** Menghubungkan temuan kelemahan web dengan aktivitas mencurigakan di log.
   - **Penulisan Laporan (±75 menit):** Melengkapi dokumen `laporan/TEMPLATE_LAPORAN.md`.
3. **Wawancara Teknis (10–15 Menit / Siswa)**  
   Sesi tanya jawab terpisah bersama pembimbing untuk memverifikasi pemahaman masing-masing siswa.

---

## 📜 Aturan Pengerjaan
* Gunakan **Developer Tools** (`F12`) di browser untuk analisis sisi klien secara wajar.
* **Penggunaan AI diperbolehkan** sebagai alat bantu belajar/analisis, tetapi setiap temuan dan solusi wajib dipahami, divalidasi, serta dicatat pada bagian *Refleksi Penggunaan AI* di laporan.
* *Flag* `LKS26{...}` **bukan satu-satunya penilaian**—setiap *flag* wajib disertai penjelasan *mengapa* celah tersebut berbahaya dan *bagaimana* cara memperbaikinya.
* Dilarang melakukan pengujian ke luar lingkungan simulasi ini.

---

## 📂 Struktur Repositori
* `index.html`, `style.css`, `app.js` — Berkas portal simulasi Nusantara FinTech.
* `laporan/TEMPLATE_LAPORAN.md` — Kerangka laporan teknis tim yang wajib diisi dan dikumpulkan.
* `README.md` — Panduan umum latihan ini.

---

*Disusun oleh: Junio Boy Smara Dinso, S.Pd. — Pelatihan Tim LKS Cyber Security 2026*
