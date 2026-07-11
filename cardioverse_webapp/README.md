# CARDIOVERSE Webapp

## Menjalankan dengan Docker

Dari root repository:

```bash
cp .env.example .env
docker compose up --build -d
```

Frontend berjalan di `http://localhost:3000` dan backend di `http://localhost:8000`.

Untuk demo Railway sementara, gunakan `NEXT_PUBLIC_WAVEREAD_API_BASE` yang menunjuk ke URL backend Railway dan ikuti `docs/RAILWAY.md`.

## Menjalankan proyek

```bash
npm install
NEXT_PUBLIC_WAVEREAD_API_BASE=http://localhost:8000 npm run dev
```

## Menjalankan tes

```bash
npm test
```

## Cakupan prototipe

- Role-based dashboard untuk `Judge Demo`, `Mahasiswa`, dan `Instruktur`
- Modul aktif `WAVEMAP` dan `WAVEREAD`
- Preview module `WAVEPULSE` dan `WAVEFORM`
- Penyimpanan progres lokal pada browser
- Halaman `WAVEREAD` terhubung ke backend FastAPI `/api/waveread/*`

## Backend WAVEREAD

Jalankan dari root repository:

```bash
python3 -m pip install -r requirements.txt
python3 -m waveread.ingest_ptbxl --sample-size 200
python3 -m waveread.refresh_questions --sample-size 200
uvicorn waveread.app:app --reload
```

Letakkan PTB-XL di `data/ecg/raw/` atau set `WAVEREAD_DATA_DIR`. Untuk deployment Docker, ikuti `docs/DEPLOYMENT.md`. Detail backend ada di `docs/WAVEREAD.md`.
Perintah `refresh_questions` memperbarui rangkaian 4–6 soal dari metadata lokal tanpa merender ulang strip.

## Versi redesign

- Login langsung dengan akun demo lokal
- Hanya dua peran: `Mahasiswa` dan `Instruktur`
- Dashboard mahasiswa berorientasi pembelajaran harian
- `WAVEREAD` menggunakan strip SVG agar tampil konsisten
