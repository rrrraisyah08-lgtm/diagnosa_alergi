# Cara Mengatasi Error "Failed to download remote update"

Error ini biasanya terjadi karena masalah koneksi atau cache. Ikuti langkah-langkah berikut:

## Solusi 1: Clear Cache dan Restart (Paling Sering Berhasil)

1. **Stop Expo Server** (tekan `Ctrl+C` di terminal)

2. **Clear Cache dan Restart:**
```bash
npx expo start --clear
```

3. **Scan ulang QR code** di Expo Go

## Solusi 2: Gunakan LAN Mode (Jika HP dan PC di WiFi yang sama)

1. **Stop Expo Server**

2. **Start dengan LAN mode:**
```bash
npm run start:lan
```

3. **Pastikan HP dan PC/Laptop terhubung ke WiFi yang sama**

4. **Scan QR code** atau masukkan IP address secara manual

## Solusi 3: Gunakan Tunnel Mode (Jika WiFi berbeda)

1. **Stop Expo Server**

2. **Start dengan Tunnel mode:**
```bash
npm run start:tunnel
```

3. **Tunggu sampai tunnel siap** (akan muncul URL tunnel)

4. **Scan QR code** yang baru

## Solusi 4: Restart Expo Go App

1. **Tutup aplikasi Expo Go** sepenuhnya (swipe away dari recent apps)

2. **Buka kembali Expo Go**

3. **Scan QR code** lagi

## Solusi 5: Clear Cache Expo Go

1. **Buka Settings** di HP
2. **Cari Expo Go** di Apps
3. **Clear Cache** dan **Clear Data**
4. **Buka kembali Expo Go**
5. **Scan QR code** lagi

## Solusi 6: Pastikan Koneksi Internet Stabil

1. **Cek koneksi internet** di PC/Laptop
2. **Cek koneksi internet** di HP
3. **Pastikan tidak ada firewall** yang memblokir Expo
4. **Coba restart router** jika perlu

## Solusi 7: Reinstall Dependencies

Jika semua solusi di atas tidak berhasil:

```bash
# Hapus node_modules dan cache
rm -rf node_modules
rm -rf .expo
npm cache clean --force

# Install ulang
npm install

# Start dengan clear cache
npm start
```

## Solusi 8: Gunakan Development Build (Alternatif)

Jika Expo Go masih bermasalah, gunakan development build:

```bash
npx expo run:android
# atau
npx expo run:ios
```

## Tips Tambahan

- **Gunakan kabel USB** untuk koneksi lebih stabil (Android)
- **Pastikan port 8081 tidak digunakan** aplikasi lain
- **Nonaktifkan VPN** jika sedang aktif
- **Cek firewall Windows** dan izinkan Node.js/Expo

## Urutan yang Disarankan

1. Coba **Solusi 1** dulu (paling mudah)
2. Jika tidak berhasil, coba **Solusi 2** (LAN mode)
3. Jika masih error, coba **Solusi 3** (Tunnel mode)
4. Jika masih bermasalah, coba **Solusi 5** (Clear cache Expo Go)
5. Terakhir, coba **Solusi 7** (Reinstall dependencies)

## Jika Masih Error

Kirimkan:
1. Screenshot error lengkap
2. Output dari terminal saat menjalankan `npm start`
3. Versi Expo Go yang digunakan
4. Sistem operasi HP (Android/iOS dan versinya)

