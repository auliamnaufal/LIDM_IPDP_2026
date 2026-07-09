# Desain Rangkaian Soal WAVEREAD per Kasus

## Tujuan

Setiap strip PTB-XL menyajikan rangkaian 4–6 soal terstruktur agar siswa berlatih beberapa aspek interpretasi dan sistem memperoleh profil kelemahan yang lebih bermakna.

## Prinsip Keselamatan

- Label dan metadata PTB-XL tetap menjadi sumber kebenaran.
- Pertanyaan klinis hanya dibuat jika jawaban didukung anotasi sumber.
- Sistem tidak menyimpulkan visibilitas gelombang P, lebar QRS, regularitas, atau urgensi klinis dari label umum yang tidak cukup spesifik.
- Pertanyaan yang tidak didukung dilewati, bukan ditebak.
- Seluruh output tetap untuk simulasi pendidikan, bukan diagnosis klinis.

## Komposisi Rangkaian

Setiap kasus memiliki 4–6 soal dari dua kelompok:

### Fondasi Strip

Soal yang jawabannya berasal dari konfigurasi renderer dan metadata kasus:

- Identifikasi lead yang ditampilkan.
- Kecepatan kertas.
- Gain/amplitudo standar.
- Dataset sumber.

### Interpretasi Berbasis Anotasi

Soal dipilih berdasarkan SCP code dan metadata PTB-XL:

- Kategori ritme yang dianotasi.
- Kategori frekuensi jika terdapat label sinus bradikardia atau sinus takikardia.
- Jenis gangguan konduksi.
- Kategori ST/T.
- Pola dan lokasi infark.
- Hipertrofi.
- Pacemaker.
- Extra beats.
- Kategori interpretasi akhir berdasarkan label sumber.

Rangkaian memprioritaskan soal interpretasi dan memakai soal fondasi untuk mencapai minimum empat soal tanpa membuat interpretasi yang tidak didukung.

## Penyimpanan Metadata

Kasus menyimpan metadata sumber terstruktur yang diperlukan untuk pembuatan soal:

- Raw SCP codes.
- Deskripsi SCP.
- Diagnostic class dan subclass.
- Rhythm statements.
- Form statements.
- Heart axis.
- Infarction stage.
- Pacemaker dan extra-beat flags.

Metadata dapat diperbarui dari `ptbxl_database.csv` dan `scp_statements.csv` yang sudah tersedia secara lokal. Waveform dan strip tidak perlu diunduh atau dirender ulang.

## API

`GET /api/waveread/next-case` mengembalikan:

```json
{
  "case": {},
  "questions": [],
  "selection_mode": "adaptive"
}
```

Daftar pertanyaan berisi 4–6 item yang diurutkan dari fondasi ke interpretasi akhir. Untuk kompatibilitas transisi, frontend hanya menggunakan `questions`; field tunggal lama tidak dipertahankan.

`POST /api/waveread/attempts` tetap menilai satu pertanyaan per request. Setiap jawaban langsung memperbarui mastery untuk skill terkait.

## Pemilihan Pertanyaan

Dalam satu kasus:

1. Ambil seluruh pertanyaan yang eligible.
2. Prioritaskan skill dengan mastery terendah.
3. Hindari question type yang baru dijawab untuk kasus yang sama jika alternatif tersedia.
4. Sertakan interpretasi akhir sebagai soal terakhir.
5. Batasi maksimal enam soal.

Pemilihan kasus tetap menggunakan adaptive case selection yang ada.

## Frontend

- Strip tetap terlihat selama seluruh rangkaian.
- Header soal menampilkan `Soal 1 dari 6`.
- Setelah submit, feedback soal tampil.
- Tombol `Lanjut ke soal berikutnya` berpindah tanpa mengganti strip.
- Setelah soal terakhir, tampilkan ringkasan skor, skill yang terlewat, dan tombol `Kasus adaptif berikutnya`.
- Progress mastery diperbarui setelah setiap jawaban.

## Perbaikan Question Bank

Generator lama diganti karena:

- Selalu membuat enam soal meski anotasi tidak mendukung.
- Jawaban rate tertentu tidak tersedia di opsi.
- Opsi interpretasi dapat duplikat.
- API selalu memilih pertanyaan pertama.

Generator baru menghasilkan opsi unik dan selalu memastikan jawaban benar tersedia di opsi.

## Pengujian

- Generator menghasilkan 4–6 pertanyaan.
- Jawaban benar selalu terdapat dalam opsi.
- Tidak ada question type unsupported.
- API mengembalikan `questions[]`.
- Pertanyaan diprioritaskan berdasarkan mastery.
- UI menyelesaikan seluruh rangkaian pada strip yang sama.
- Semua attempt tersimpan dan mastery diperbarui.
- Ringkasan akhir menampilkan kelemahan dalam Bahasa Indonesia.
- Existing 200-case database dapat di-refresh tanpa rendering ulang.
