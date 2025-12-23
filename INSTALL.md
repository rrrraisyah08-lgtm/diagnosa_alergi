# Instruksi Instalasi dan Troubleshooting

## Jika Ada Error di Expo Go

### 1. Install Dependencies
Pastikan semua dependencies sudah terinstall:

```bash
npm install
```

### 2. Install AsyncStorage (PENTING!)
AsyncStorage diperlukan untuk menyimpan data pasien. Install dengan:

```bash
npx expo install @react-native-async-storage/async-storage
```

Atau jika menggunakan npm:
```bash
npm install @react-native-async-storage/async-storage
```

### 3. Restart Expo
Setelah install dependencies, restart Expo:

1. Tekan `Ctrl+C` di terminal untuk stop Expo
2. Jalankan lagi: `npm start`
3. Scan ulang QR code di Expo Go

### 4. Clear Cache (Jika Masih Error)
Jika masih ada error, coba clear cache:

```bash
npx expo start -c
```

Atau:
```bash
npm start -- --clear
```

### 5. Rebuild Node Modules (Jika Masih Error)
```bash
rm -rf node_modules
npm install
```

## Error yang Sering Terjadi

### "Cannot find module '@react-native-async-storage/async-storage'"
**Solusi:** Install AsyncStorage (lihat langkah 2 di atas)

### "undefined is not an object"
**Solusi:** 
- Pastikan semua parameter sudah diisi dengan benar
- Restart Expo dengan clear cache

### "JSON parse error"
**Solusi:** 
- Sudah diperbaiki di kode dengan error handling
- Pastikan navigasi dilakukan dengan benar

### "Module not found"
**Solusi:**
- Pastikan semua file di folder `app/` dan `utils/` sudah ada
- Restart Expo

## Struktur File yang Harus Ada

```
app/
  ├── index.tsx
  ├── personal-data.tsx
  ├── screening.tsx
  ├── result.tsx
  ├── doctor-login.tsx
  ├── doctor-dashboard.tsx
  └── _layout.tsx

utils/
  ├── forwardChaining.ts
  └── storage.ts
```

## Test Aplikasi

1. Buka aplikasi di Expo Go
2. Klik "Isi Data Diri"
3. Isi form dan klik "Lanjut"
4. Jawab 7 pertanyaan screening
5. Klik "Hasil" untuk melihat diagnosis
6. Untuk dashboard dokter, password: `dokter123`

## Jika Masih Ada Error

1. Buka "View error log" di Expo Go
2. Copy pesan error lengkapnya
3. Periksa apakah error tersebut sudah ada di daftar di atas
4. Jika belum, coba restart Expo dengan clear cache

