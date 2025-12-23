# Aplikasi Sistem Pakar Deteksi Alergi

Aplikasi mobile sederhana menggunakan React Native dan Expo Go untuk sistem pakar menentukan jenis alergi pada pasien menggunakan metode Forward Chaining.

## Fitur Aplikasi

### 1. Halaman Welcome (Beranda)
- Penjelasan tentang sistem pakar
- Penjelasan metode Forward Chaining
- Penjelasan cara kerja sistem dalam aplikasi
- Ucapan pembuka
- Tombol "Isi Data Diri"
- Tombol "Login Dokter"

### 2. Halaman Isi Data Diri
- Input nama lengkap
- Tanggal otomatis (sistem)
- Input usia
- Pilihan jenis kelamin (Laki-laki/Perempuan)
- Tombol "Lanjut" untuk ke halaman screening

### 3. Halaman Screening
- 7 pertanyaan dengan pilihan Ya/Tidak:
  1. (Bobot: 2) Apakah Anda sering mengalami gatal, ruam, atau iritasi kulit setelah menyentuh suatu benda?
  2. (Bobot: 2) Apakah Anda pernah mengalami gatal pada mulut, pembengkakan bibir, atau reaksi pencernaan setelah makan makanan tertentu?
  3. (Bobot: 3) Apakah Anda mudah bersin, batuk, atau hidung tersumbat saat berada di tempat berdebu?
  4. (Bobot: 2) Apakah Anda pernah mengalami mual, muntah, atau diare setelah mengonsumsi makanan tertentu?
  5. (Bobot: 2) Apakah mata Anda sering gatal, merah, atau berair ketika berada di luar?
  6. (Bobot: 1) Apakah gejala Anda sering muncul berulang pada kondisi yang sama?
  7. (Bobot: 2) Apakah Anda atau keluarga Anda memiliki riwayat alergi sebelumnya?
- Progress bar menunjukkan kemajuan
- Navigasi antar pertanyaan
- Tombol "Hasil" untuk melihat diagnosis

### 4. Halaman Hasil
- Menampilkan hasil diagnosis menggunakan Forward Chaining
- Menentukan apakah pasien memiliki alergi atau tidak
- Jika memiliki alergi, menampilkan jenis alergi yang paling mungkin:
  - Alergi Kulit
  - Alergi Makanan
  - Alergi Pernapasan
  - Alergi Lingkungan
- Menampilkan cara pencegahan sesuai jenis alergi
- Penjelasan proses Forward Chaining
- Data otomatis tersimpan untuk dashboard dokter

### 5. Dashboard Dokter
- Login dengan password: `dokter123`
- Menampilkan ringkasan data:
  - Total pasien
  - Jumlah pasien dengan alergi
  - Jumlah pasien tanpa alergi
  - Jenis alergi yang sering memicu
  - Distribusi usia pasien
  - Distribusi jenis kelamin
- Daftar lengkap semua pasien dengan detail:
  - Nama
  - Tanggal
  - Usia
  - Jenis kelamin
  - Skor
  - Jenis alergi

## Cara Instalasi

1. Install dependencies:
```bash
npm install
```

2. Install AsyncStorage (jika belum):
```bash
npx expo install @react-native-async-storage/async-storage
```

3. Jalankan aplikasi:
```bash
npm start
```

4. Scan QR code dengan Expo Go di smartphone Anda

## Teknologi yang Digunakan

- React Native
- Expo Go
- Expo Router (untuk navigasi)
- AsyncStorage (untuk penyimpanan data lokal)
- TypeScript

## Metode Forward Chaining

Sistem menggunakan Forward Chaining dengan langkah-langkah:

1. **Pengumpulan Data**: Mengumpulkan jawaban dari 7 pertanyaan screening
2. **Perhitungan Skor**: Setiap jawaban "Ya" dikonversi menjadi skor berdasarkan bobot pertanyaan
3. **Penerapan Rules**: Sistem menerapkan aturan-aturan untuk menentukan jenis alergi:
   - Alergi Kulit: Skor minimal 4, dengan pertanyaan 1 dan 7
   - Alergi Makanan: Skor minimal 5, dengan pertanyaan 2 dan 4
   - Alergi Pernapasan: Skor minimal 5, dengan pertanyaan 3
   - Alergi Lingkungan: Skor minimal 4, dengan pertanyaan 5
4. **Penentuan Hasil**: Sistem menentukan jenis alergi dengan skor tertinggi atau match terbanyak

## Struktur File

```
app/
  ├── index.tsx              # Halaman welcome
  ├── personal-data.tsx      # Halaman isi data diri
  ├── screening.tsx          # Halaman screening
  ├── result.tsx             # Halaman hasil
  ├── doctor-login.tsx       # Halaman login dokter
  ├── doctor-dashboard.tsx   # Dashboard dokter
  └── _layout.tsx            # Layout dan routing

utils/
  ├── forwardChaining.ts     # Logic Forward Chaining
  └── storage.ts             # Penyimpanan data dengan AsyncStorage
```

## Catatan

- Password dokter default: `dokter123`
- Data pasien disimpan secara lokal menggunakan AsyncStorage
- Aplikasi dapat dijalankan di Android dan iOS melalui Expo Go

