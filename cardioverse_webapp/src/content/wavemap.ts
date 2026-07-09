export const WAVEMAP_VIEWBOX = {
  width: 320,
  height: 500
} as const;

export const wavemapTargets = {
  RA: {
    point: { x: 54, y: 270 },
    tolerance: 24,
    location: "Pergelangan atau lengan bawah kanan",
    hint: "Tempatkan RA pada ekstremitas kanan pasien, yaitu sisi kiri layar.",
    success: "Posisi RA benar pada ekstremitas kanan pasien."
  },
  LA: {
    point: { x: 266, y: 270 },
    tolerance: 24,
    location: "Pergelangan atau lengan bawah kiri",
    hint: "Tempatkan LA pada ekstremitas kiri pasien, yaitu sisi kanan layar.",
    success: "Posisi LA benar pada ekstremitas kiri pasien."
  },
  RL: {
    point: { x: 128, y: 470 },
    tolerance: 24,
    location: "Pergelangan kaki atau tungkai bawah kanan",
    hint: "Tempatkan RL pada tungkai kanan pasien, yaitu sisi kiri layar.",
    success: "Posisi RL benar pada tungkai kanan pasien."
  },
  LL: {
    point: { x: 192, y: 470 },
    tolerance: 24,
    location: "Pergelangan kaki atau tungkai bawah kiri",
    hint: "Tempatkan LL pada tungkai kiri pasien, yaitu sisi kanan layar.",
    success: "Posisi LL benar pada tungkai kiri pasien."
  },
  V1: {
    point: { x: 151, y: 170 },
    tolerance: 12,
    location: "Sela interkostal 4, tepi kanan sternum",
    hint: "Cari sela interkostal keempat di tepi kanan sternum pasien, yaitu kiri garis tengah layar.",
    success: "Posisi V1 benar di sela interkostal keempat, tepi kanan sternum."
  },
  V2: {
    point: { x: 169, y: 170 },
    tolerance: 12,
    location: "Sela interkostal 4, tepi kiri sternum",
    hint: "Cari sela interkostal keempat di tepi kiri sternum pasien, yaitu kanan garis tengah layar.",
    success: "Posisi V2 benar di sela interkostal keempat, tepi kiri sternum."
  },
  V3: {
    point: { x: 181, y: 181 },
    tolerance: 12,
    location: "Titik tengah antara V2 dan V4",
    hint: "Tempatkan V3 tepat di tengah garis diagonal antara V2 dan V4.",
    success: "Posisi V3 benar di antara V2 dan V4."
  },
  V4: {
    point: { x: 193, y: 192 },
    tolerance: 12,
    location: "Sela interkostal 5, garis midklavikula kiri",
    hint: "Cari sela interkostal kelima pada garis midklavikula kiri pasien.",
    success: "Posisi V4 benar di sela interkostal kelima, garis midklavikula kiri."
  },
  V5: {
    point: { x: 211, y: 192 },
    tolerance: 12,
    location: "Garis aksila anterior kiri, sejajar V4",
    hint: "Tempatkan V5 pada garis aksila anterior kiri dan pertahankan sejajar horizontal dengan V4.",
    success: "Posisi V5 benar pada garis aksila anterior kiri, sejajar V4."
  },
  V6: {
    point: { x: 226, y: 192 },
    tolerance: 12,
    location: "Garis midaksila kiri, sejajar V4–V5",
    hint: "Tempatkan V6 pada garis midaksila kiri dan pertahankan sejajar horizontal dengan V4 dan V5.",
    success: "Posisi V6 benar pada garis midaksila kiri, sejajar V4 dan V5."
  }
} as const;

export type WavemapLeadId = keyof typeof wavemapTargets;
export type WavemapPoint = { x: number; y: number };
