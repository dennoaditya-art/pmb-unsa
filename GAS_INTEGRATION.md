# Google API Integration — PMB UNSA

## Overview

Aplikasi ini menggunakan **Google Service Account** untuk mengakses Google Sheets (database) dan Google Drive (penyimpanan berkas) langsung dari Next.js API Routes — tanpa perantara Google Apps Script.

## Architecture

```
Client (Browser) → Next.js API Route → Google Sheets API (data)
                                    → Google Drive API (files)
```

## Setup

### 1. Buat Google Service Account
1. Buka [GCP Console](https://console.cloud.google.com/) → IAM → Service Accounts
2. Buat service account baru, download JSON key
3. Copy `client_email` dan `private_key` ke `.env.local`
4. Enable **Google Sheets API** dan **Google Drive API** di GCP

### 2. Buat Google Sheet
- Buat sheet baru, beri nama `PMB UNSA - Data Pendaftar`
- Share sheet dengan email service account sebagai **Editor**
- Copy Sheet ID dari URL

### 3. Buat Google Drive Folder
- Buat folder utama di Google Drive
- Share folder dengan email service account sebagai **Editor**
- Copy Folder ID dari URL

## Environment Variables

Lihat `.env.local` untuk daftar lengkap konfigurasi.

## API Endpoints

| Endpoint | Method | Deskripsi |
|----------|--------|-----------|
| `/api/daftar` | POST | Menerima form data + file upload, simpan ke Sheet & Drive |
| `/api/cek-status` | POST | Cari data pendaftar berdasarkan nomor pendaftaran |
| `/api/admin/login` | POST | Login admin (email + password) |
| `/api/admin/logout` | POST | Logout admin |
| `/api/admin/me` | GET | Cek session admin |
| `/api/admin/data` | GET | Ambil semua data pendaftar |
| `/api/admin/status` | PATCH | Update status pendaftar |

## Security Notes

- **Never commit** `.env.local` ke repository
- **Wajib ganti** `SESSION_SECRET` dengan random string panjang (min 32 karakter)
- **Wajib ganti** `ADMIN_PASSWORD` dengan password kuat
- Pastikan Service Account hanya punya akses ke Sheet & Folder yang diperlukan
