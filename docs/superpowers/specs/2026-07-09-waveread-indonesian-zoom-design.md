# Desain Lokalisasi dan Zoom WAVEREAD

## Tujuan

Mengubah seluruh pengalaman WAVEREAD menjadi Bahasa Indonesia dan membuat strip EKG lebih mudah dibaca melalui zoom serta scroll, tanpa mengubah dataset PTB-XL, jawaban benar, atau logika scoring.

## Lokalisasi

Terjemahan dilakukan pada layer tampilan Next.js. Nilai internal dari API tetap digunakan tanpa perubahan saat jawaban dikirim ke backend.

Konten yang diterjemahkan:

- Status loading, error, retry, submit, dan next case.
- Label kasus, tingkat kesulitan, dan status validasi sumber.
- Jenis pertanyaan, prompt, dan opsi jawaban.
- Label skill dan error tag.
- Feedback skor dan penjelasan edukasional.
- Panel progres siswa.
- Disclaimer ditampilkan sebagai: “Hanya untuk simulasi pendidikan. Bukan untuk diagnosis klinis.”

Pemetaan harus deterministik dan mencakup seluruh question type, label ontology, skill tag, serta opsi jawaban yang dihasilkan oleh backend saat ini.

## Kompatibilitas Scoring

Komponen formulir menampilkan label Bahasa Indonesia tetapi menyimpan dan mengirim nilai asli dari API. Contoh:

- Tampilan: `Tidak teratur`
- Nilai yang dikirim: `Irregular`

Dengan demikian, database berisi 1.200 soal yang sudah ada tidak perlu dimigrasikan atau di-ingest ulang.

## Viewer EKG

Viewer mempertahankan SVG asli dari endpoint media terkontrol.

Kontrol:

- Tombol perkecil.
- Tombol perbesar.
- Tombol reset.
- Indikator persentase zoom.

Perilaku:

- Zoom minimum 100%.
- Zoom maksimum 300%.
- Perubahan zoom per langkah 25%.
- Area viewport memiliki tinggi tetap yang lebih besar daripada tampilan sebelumnya.
- Ketika gambar melampaui viewport, pengguna dapat scroll horizontal dan vertikal.
- Reset mengembalikan zoom ke 100% dan posisi scroll ke kiri atas.
- Tidak ada waveform sintetis sebagai fallback.

## Feedback

Raw identifier tidak ditampilkan kepada pengguna. Contoh feedback:

- `Score: 0` menjadi `Skor: 0`.
- `Review missed skill tags.` menjadi `Jawaban belum tepat. Tinjau kembali materi berikut.`
- `Missed skills: rhythm_regular` menjadi `Materi yang perlu ditinjau: Regularitas irama`.

Penjelasan kasus diterjemahkan berdasarkan label ontology secara deterministik.

## Pengujian

Pengujian frontend mencakup:

- Prompt dan opsi tampil dalam Bahasa Indonesia.
- Nilai internal asli tetap dikirim saat submit.
- Error tag tampil sebagai label Bahasa Indonesia.
- Tombol zoom mengubah persentase dan lebar gambar.
- Batas zoom 100–300%.
- Reset mengembalikan zoom dan posisi scroll.
- Disclaimer Bahasa Indonesia selalu tampil.
- Route WAVEREAD tetap memuat SVG PTB-XL yang nyata.

Backend tidak memerlukan perubahan untuk fitur ini.
