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
  {
    emoji: "🔍",
    title: "Pastikan Keamanan Lokasi",
    desc: "Amankan penolong, korban, dan lingkungan sebelum bertindak.",
    details: [
      "Jangan langsung memberikan CPR sebelum memastikan lokasi aman.",
      "Jika aman untuk dipindahkan, letakkan korban pada permukaan yang rata.",
      "Jika korban tidak sadar setelah kecelakaan, curigai cedera leher dan tunggu tenaga kesehatan untuk memindahkannya."
    ]
  },
  {
    emoji: "👋",
    title: "Cek Respons dan Pernapasan",
    desc: "Panggil, tepuk bahu, lalu nilai napas normal.",
    details: [
      "Panggil korban sambil menepuk atau menggoyangkan bahu secara hati-hati.",
      "Korban yang tidak merespons dan tidak bernapas atau hanya bernapas tidak normal (gasping) dianggap mengalami henti jantung."
    ]
  },
  {
    emoji: "📞",
    title: "Aktifkan Bantuan Darurat",
    desc: "Hubungi 119 dan minta AED sesegera mungkin.",
    details: [
      "Hubungi 119 atau rumah sakit terdekat. Sampaikan bahwa korban tidak sadar, dicurigai mengalami henti jantung, dan berikan lokasi kejadian.",
      "Jika ada orang lain, minta mereka menghubungi 119 dan mengambil AED sementara Anda memulai CPR."
    ]
  },
  {
    emoji: "🫁",
    title: "Tentukan Kebutuhan CPR",
    desc: "Mulai bila korban tidak responsif dan tidak bernapas normal.",
    details: [
      "Penolong awam tidak perlu memeriksa denyut nadi karena pemeriksaan tersebut sulit dilakukan secara cepat.",
      "Segera mulai CPR bila korban tidak merespons serta tidak bernapas normal atau hanya gasping."
    ]
  },
  {
    emoji: "👐",
    title: "Posisi Tangan",
    desc: "Letakkan tumit tangan pada setengah bawah sternum.",
    details: [
      "Berlutut di samping korban.",
      "Letakkan tumit satu tangan pada setengah bawah sternum, lalu letakkan tumit tangan lainnya di atas tangan pertama."
    ]
  },
  {
    emoji: "✊",
    title: "Kualitas Kompresi",
    desc: "Laju 100–120/menit, kedalaman 5–6 cm, recoil penuh.",
    details: [
      "Berikan kompresi kuat dan berirama pada setengah bawah sternum dengan laju 100–120 kali per menit.",
      "Untuk korban dewasa, targetkan kedalaman 5–6 cm.",
      "Berikan kesempatan relaksasi dada secara sempurna setelah setiap kompresi dan minimalkan interupsi."
    ]
  },
  {
    emoji: "💨",
    title: "Kompresi dan Napas 30:2",
    desc: "Berikan 30 kompresi diikuti maksimal 2 napas bantuan.",
    details: [
      "Satu siklus terdiri dari 30 kompresi dan 2 napas bantuan.",
      "Hindari ventilasi berlebihan: berikan maksimal 2 napas bantuan setelah 30 kompresi."
    ]
  },
  {
    emoji: "🔄",
    title: "Evaluasi Setelah 5 Siklus",
    desc: "Nilai kembali setelah lima rangkaian 30:2.",
    details: [
      "Setelah 5 siklus, evaluasi kembali korban. Jika denyut nadi belum teraba, lanjutkan CPR sampai bantuan datang.",
      "Jika napas atau denyut nadi kembali, hentikan CPR dan tempatkan korban pada posisi pemulihan sambil terus memantau."
    ]
  },
  {
    emoji: "✋",
    title: "Kapan CPR Dihentikan",
    desc: "Hentikan hanya bila salah satu kondisi penghentian terpenuhi.",
    details: [
      "CPR dapat dihentikan bila korban kembali bernapas atau bergerak spontan, tenaga kesehatan mengambil alih, keselamatan penolong terancam, atau penolong kelelahan.",
      "Jika sirkulasi dan napas kembali, gunakan posisi pemulihan dan pantau korban."
    ]
  },
  {
    emoji: "⚡",
    title: "Gunakan AED",
    desc: "Pasang AED segera dan ikuti instruksi perangkat.",
    details: [
      "Jika ada dua penolong, satu penolong tetap melakukan CPR sementara penolong kedua menyalakan dan memasang AED.",
      "Pasang bantalan pada dada kanan atas dan dada kiri bawah sesuai gambar pada perangkat.",
      "Saat AED menganalisis irama, pastikan tidak ada yang menyentuh korban.",
      "Ikuti instruksi shock jika dianjurkan; bila shock tidak dianjurkan, segera lanjutkan CPR."
    ]
  }
];

export type WaveformFeedbackEvent = {
  id: string;
  scenario: "rjp" | "lifting";
  severity: "good" | "warning" | "critical";
  channel: "text" | "audio";
  title: string;
  message: string;
  focusArea: string;
  timestampSeconds: number;
};

export type WaveformScenario = {
  label: string;
  shortLabel: string;
  setup: string;
  frameGuide: string;
  focusAreas: string[];
  checklist: string[];
  events: WaveformFeedbackEvent[];
};

export const waveformScenarios: Record<"rjp" | "lifting", WaveformScenario> = {
  rjp: {
    label: "Teknik RJP",
    shortLabel: "RJP",
    setup:
      "Letakkan ponsel pada tripod atau minta teman memegang kamera dari sisi korban agar bahu, lengan, dan dada terlihat penuh.",
    frameGuide: "Pastikan area dada, siku, bahu, dan ritme gerakan masuk dalam bingkai.",
    focusAreas: [
      "Posisi tangan pada setengah bawah sternum",
      "Lengan lurus saat kompresi",
      "Laju kompresi 100–120/menit",
      "Kedalaman dewasa 5–6 cm",
      "Recoil dada penuh",
      "Interupsi minimal"
    ],
    checklist: [
      "Korban berada di permukaan rata.",
      "Kamera stabil, tidak terlalu dekat.",
      "Badan penolong terlihat dari bahu sampai pinggang."
    ],
    events: [
      {
        id: "rjp-rate-good",
        scenario: "rjp",
        severity: "good",
        channel: "text",
        title: "Laju kompresi stabil",
        message: "Ritme kompresi berada di rentang latihan 100–120 kali per menit.",
        focusArea: "Laju kompresi",
        timestampSeconds: 8
      },
      {
        id: "rjp-arm-warning",
        scenario: "rjp",
        severity: "warning",
        channel: "text",
        title: "Lengan mulai menekuk",
        message: "Luruskan siku agar gaya kompresi turun vertikal ke sternum.",
        focusArea: "Postur lengan",
        timestampSeconds: 17
      },
      {
        id: "rjp-depth-critical",
        scenario: "rjp",
        severity: "critical",
        channel: "text",
        title: "Kedalaman perlu dikoreksi",
        message: "Target latihan untuk dewasa adalah 5–6 cm dengan recoil penuh.",
        focusArea: "Kedalaman kompresi",
        timestampSeconds: 26
      }
    ]
  },
  lifting: {
    label: "Lifting & Moving",
    shortLabel: "Lifting",
    setup:
      "Letakkan ponsel pada tripod atau minta teman merekam dari diagonal depan agar postur punggung, kaki, dan koordinasi tim terlihat.",
    frameGuide: "Pastikan seluruh tubuh penolong dan arah perpindahan pasien masuk dalam bingkai.",
    focusAreas: [
      "Punggung netral",
      "Tumpuan kaki stabil",
      "Beban dekat dengan tubuh",
      "Komunikasi tim sebelum angkat",
      "Gerakan serentak",
      "Hindari memutar badan saat membawa"
    ],
    checklist: [
      "Jalur perpindahan sudah aman.",
      "Semua anggota tim terlihat kamera.",
      "Hitungan aba-aba disepakati sebelum gerakan."
    ],
    events: [
      {
        id: "lifting-stance-good",
        scenario: "lifting",
        severity: "good",
        channel: "text",
        title: "Tumpuan kaki stabil",
        message: "Basis kaki cukup lebar sebelum mulai mengangkat.",
        focusArea: "Stabilitas",
        timestampSeconds: 6
      },
      {
        id: "lifting-spine-warning",
        scenario: "lifting",
        severity: "warning",
        channel: "text",
        title: "Punggung netral perlu dijaga",
        message: "Turunkan badan dengan lutut, bukan membungkukkan punggung.",
        focusArea: "Postur punggung",
        timestampSeconds: 14
      },
      {
        id: "lifting-team-critical",
        scenario: "lifting",
        severity: "critical",
        channel: "text",
        title: "Komunikasi tim belum sinkron",
        message: "Gunakan hitungan yang jelas sebelum mengangkat atau memindahkan pasien.",
        focusArea: "Komunikasi tim",
        timestampSeconds: 22
      }
    ]
  }
};
