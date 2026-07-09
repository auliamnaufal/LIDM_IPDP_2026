export const wavemapTargets = {
  RA: {
    point: { x: 38, y: 208 },
    tolerance: 40,
    hint: "Arahkan RA ke pergelangan tangan kanan.",
    success: "Posisi RA benar di pergelangan tangan kanan."
  },
  LA: {
    point: { x: 242, y: 208 },
    tolerance: 40,
    hint: "Arahkan LA ke pergelangan tangan kiri.",
    success: "Posisi LA benar di pergelangan tangan kiri."
  },
  RL: {
    point: { x: 82, y: 418 },
    tolerance: 40,
    hint: "Arahkan RL ke pergelangan kaki kanan.",
    success: "Posisi RL benar di pergelangan kaki kanan."
  },
  LL: {
    point: { x: 198, y: 418 },
    tolerance: 40,
    hint: "Arahkan LL ke pergelangan kaki kiri.",
    success: "Posisi LL benar di pergelangan kaki kiri."
  },
  V1: {
    point: { x: 48, y: 38 },
    tolerance: 8,
    hint: "Periksa kembali sela interkostal keempat di tepi sternum kanan.",
    success: "Posisi V1 benar di sela interkostal keempat kanan."
  },
  V2: {
    point: { x: 55, y: 38 },
    tolerance: 8,
    hint: "Fokus pada tepi sternum kiri di sela interkostal keempat.",
    success: "Posisi V2 sudah tepat."
  },
  V3: {
    point: { x: 60, y: 46 },
    tolerance: 8,
    hint: "Tempatkan V3 di antara V2 dan V4.",
    success: "Posisi V3 sudah tepat."
  },
  V4: {
    point: { x: 66, y: 54 },
    tolerance: 8,
    hint: "Tempatkan V4 di sela interkostal kelima garis midklavikula.",
    success: "Posisi V4 sudah tepat."
  },
  V5: {
    point: { x: 72, y: 54 },
    tolerance: 8,
    hint: "Tempatkan V5 di garis aksila anterior sejajar V4.",
    success: "Posisi V5 sudah tepat."
  },
  V6: {
    point: { x: 78, y: 54 },
    tolerance: 8,
    hint: "Tempatkan V6 di garis aksila tengah sejajar V4.",
    success: "Posisi V6 sudah tepat."
  }
} as const;
