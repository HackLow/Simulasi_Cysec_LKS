# Laporan Teknis Keamanan — Portal Nusantara FinTech

**Nama Tim / Kompetisi:** Persiapan LKS Cyber Security 2026  
**Tanggal Pengerjaan:** [Isi Tanggal]  
**Tautan Target:** `https://hacklow.github.io/Simulasi_Cysec_LKS/`

### Anggota Tim & Pembagian Peran
| No | Nama Siswa | Peran | Fokus Utama |
| :--- | :--- | :--- | :--- |
| 1 | [Nama Siswa A] | Reconnaissance & Log Analysis | Pemetaan halaman publik, analisis log Admin, identifikasi anomali/IP |
| 2 | [Nama Siswa B] | Web Security & Remediation | Audit aplikasi sisi klien, kontrol akses antar peran, rancangan perbaikan |

---

## 1. Ringkasan Eksekutif
*[Tuliskan 1–2 paragraf singkat mengenai gambaran umum kondisi keamanan portal Nusantara FinTech, risiko utama yang ditemukan, dan dampak potensialnya jika portal ini digunakan secara nyata.]*

---

## 2. Daftar Temuan Kerentanan & Bukti *Flag*
Catat setiap celah yang ditemukan beserta *flag* `LKS26{...}` (jika ada), tingkat risiko, dan bukti pendukungnya.

| No | Area / Peran | Nama Temuan / Celah | Risiko (Rendah/Sedang/Tinggi) | Flag Ditemukan (`LKS26{...}`) | Bukti / Screenshot |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Dashboard Admin (Log) | *[Contoh: Aktivitas akses ilegal pada log]* | Tinggi | `LKS26{...}` | `[Lampirkan screenshot]` |
| 2 | Dashboard Superadmin / Kode | *[Contoh: Eksposur token/kredensial sisi klien]* | Tinggi | `LKS26{...}` | `[Lampirkan screenshot]` |
| 3 | Halaman Login / Autentikasi | *[Isi temuan autentikasi]* | *[Isi risiko]* | *(Opsional)* | `[Lampirkan screenshot]` |
| 4 | *[Area lain jika ada]* | *[Isi temuan tambahan]* | *[Isi risiko]* | *(Opsional)* | `[Lampirkan screenshot]` |

---

## 3. Analisis Kronologi Log (Siswa A)
Ringkas temuan dari *pre-seed* log dan aliran *live log* pada dashboard **Admin**:

* **Alamat IP Mencurigakan:** `[Isi IP yang terdeteksi]`
* **Pola Aktivitas (`WARN` / `ALERT`):**
  1. `[Waktu / Jenis Aktivitas 1]`
  2. `[Waktu / Jenis Aktivitas 2]`
  3. `[Waktu / Jenis Aktivitas 3]`
* **Proses Dekode *Payload*:** *[Jelaskan secara singkat metode yang digunakan untuk membaca teks Base64 pada baris `ALERT` hingga mendapatkan flag.]*

---

## 4. Rekomendasi Perbaikan & Cara Validasi (Siswa B)
Susun langkah perbaikan teknis agar portal aman ketika dipindahkan ke lingkungan produksi (*server-side*).

| No | Temuan | Rekomendasi Perbaikan | Cara Memvalidasi Perbaikan |
| :--- | :--- | :--- | :--- |
| 1 | Autentikasi sisi klien | Pindahkan proses login dan pengecekan peran ke server (*backend*). | Pastikan *password*/token tidak terlihat di *source code* browser. |
| 2 | Penyimpanan kredensial/token | Gunakan *password hashing* dan pisahkan rahasia ke *environment variable* server. | Cek kode publik untuk memastikan tidak ada teks sensitif tersisa. |
| 3 | *[Temuan tambahan]* | *[Isi solusi teknis]* | *[Isi cara pengujian ulang]* |

---

## 5. Refleksi Penggunaan AI
* **Bagian yang dibantu AI:** *[Sebutkan topik atau langkah yang dibantu AI selama investigasi/penyusunan laporan.]*
* **Cara tim memvalidasi jawaban AI:** *[Jelaskan bagaimana kalian memastikan informasi dari AI benar-benar sesuai dengan bukti di website.]*

---

## 6. Kesimpulan
*[Tuliskan kesimpulan singkat tim mengenai pelajaran utama dari simulasi Nusantara FinTech ini.]*
