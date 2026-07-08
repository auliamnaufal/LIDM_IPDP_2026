export const wavemapTargets = {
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
  }
} as const;
