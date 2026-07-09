export const studentSnapshot = {
  name: "Rina Kusuma Dewi",
  initials: "RK",
  totalCases: 42,
  accuracy: 78,
  streak: 7,
  weekAccuracy: [62, 70, 68, 75, 80, 74, 78],
  modules: [
    { key: "waveread", title: "WAVEREAD", description: "Interpretasi ritme EKG", progress: 68, icon: "⌁" },
    { key: "wavemap", title: "WAVEMAP", description: "Simulasi penempatan lead", progress: 45, icon: "◎" },
    { key: "wavepulse", title: "WAVEPULSE", description: "Latihan CPR terpandu", progress: 30, icon: "♡" },
    { key: "waveform", title: "WAVEFORM", description: "AI coach teknik klinis", progress: 10, icon: "▭" }
  ] as const,
  activity: [
    { module: "WAVEREAD", label: "Hari ini · 5 sesi", score: 80, icon: "⌁" },
    { module: "WAVEPULSE", label: "Kemarin · 3 sesi", score: 85, icon: "♡" },
    { module: "WAVEMAP", label: "2 hari lalu · 4 sesi", score: 60, icon: "◎" },
    { module: "WAVEREAD", label: "3 hari lalu · 6 sesi", score: 90, icon: "⌁" }
  ],
  insight:
    "Akurasi AFib kamu 52% — di bawah target 70%. Latihan WAVEREAD hari ini direkomendasikan."
};

export const instructorSnapshot = {
  initials: "AF",
  className: "Blok Kardiovaskuler 2026",
  total: 28,
  active: 19,
  avgAccuracy: 71,
  students: [
    { initials: "RK", name: "Rina Kusuma Dewi", meta: "7 hari · Hari ini", accuracy: 78, status: "Aktif", tone: "green" },
    { initials: "BP", name: "Bagas Prasetyo", meta: "12 hari · Hari ini", accuracy: 85, status: "Unggul", tone: "green" },
    { initials: "SN", name: "Siti Nur Aisyah", meta: "3 hari · Kemarin", accuracy: 62, status: "Perlu Perhatian", tone: "red" },
    { initials: "DF", name: "Dimas Firmansyah", meta: "21 hari · Hari ini", accuracy: 90, status: "Unggul", tone: "green" },
    { initials: "AR", name: "Anisa Rahmawati", meta: "1 hari · 3 hari lalu", accuracy: 55, status: "Perlu Perhatian", tone: "red" },
    { initials: "RH", name: "Rizal Hakim", meta: "5 hari · Hari ini", accuracy: 73, status: "Aktif", tone: "amber" }
  ],
  weakTopics: [
    { topic: "Atrial Fibrillation", count: 14, avg: 52 },
    { topic: "CPR — Kedalaman Kompresi", count: 12, avg: 55 },
    { topic: "Wide QRS Tachycardia", count: 11, avg: 58 },
    { topic: "AV Block — Derajat II", count: 9, avg: 61 }
  ]
};

export const cprSteps = [
  { emoji: "🔍", title: "Pastikan Keamanan Lokasi", desc: "Periksa apakah lokasi aman sebelum mendekati korban." },
  { emoji: "👋", title: "Cek Respons Pasien", desc: "Tepuk bahu dan panggil keras-keras." },
  { emoji: "📞", title: "Aktifkan Bantuan Darurat", desc: "Minta orang lain telepon 119 dan ambil AED." },
  { emoji: "🩺", title: "Cek Nadi dan Nafas", desc: "Nadi karotis + amati dada, maksimal 10 detik." },
  { emoji: "✊", title: "30 Kompresi Dada", desc: "100–120/mnt, kedalaman 5–6 cm, recoil penuh." },
  { emoji: "💨", title: "Buka Jalan Nafas", desc: "Head-tilt chin-lift untuk membuka airway." },
  { emoji: "🫂", title: "2 Napas Bantuan", desc: "Satu napas per detik, amati pergerakan dada." },
  { emoji: "🔄", title: "Lanjutkan Siklus 30:2", desc: "Terus hingga AED siap atau bantuan profesional tiba." }
];

export const waveformFeedback = [
  { type: "good", text: "Posisi tangan sudah benar di tengah sternum." },
  { type: "good", text: "Laju kompresi sekitar 110 per menit — dalam rentang target 100–120." },
  { type: "improve", text: "Tingkatkan kedalaman kompresi. Target 5–6 cm." },
  { type: "improve", text: "Pertahankan lengan tetap lurus saat kompresi." }
];
