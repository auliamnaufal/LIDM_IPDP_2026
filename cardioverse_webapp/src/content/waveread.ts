export type WavereadCase = {
  id: string;
  title: string;
  focusTopic: string;
  rhythmLabel: string;
  explanation: string;
  hints: string[];
  stripPoints: Array<{ x: number; y: number }>;
};

export const wavereadCases: WavereadCase[] = [
  {
    id: "case-sinus-01",
    title: "Irama sinus normal",
    focusTopic: "rhythm-regularity",
    rhythmLabel: "Normal Sinus Rhythm",
    explanation: "Irama reguler dengan kompleks QRS sempit dan gelombang P konsisten.",
    hints: [
      "Nilai terlebih dahulu keteraturan R-R.",
      "Perhatikan hubungan P dengan QRS."
    ],
    stripPoints: [
      { x: 0, y: 70 },
      { x: 30, y: 70 },
      { x: 55, y: 25 },
      { x: 70, y: 95 },
      { x: 88, y: 35 },
      { x: 120, y: 70 },
      { x: 160, y: 70 },
      { x: 185, y: 25 },
      { x: 200, y: 95 },
      { x: 218, y: 35 },
      { x: 250, y: 70 },
      { x: 320, y: 70 }
    ]
  },
  {
    id: "case-bbb-02",
    title: "QRS melebar pada bundle branch block",
    focusTopic: "qrs-width",
    rhythmLabel: "Bundle Branch Block",
    explanation: "Kompleks QRS melebar sehingga fokus evaluasi utama adalah durasi QRS.",
    hints: [
      "Ukur kembali lebar kompleks QRS.",
      "Bandingkan lebar QRS dengan ambang normal."
    ],
    stripPoints: [
      { x: 0, y: 70 },
      { x: 28, y: 70 },
      { x: 50, y: 20 },
      { x: 78, y: 100 },
      { x: 105, y: 25 },
      { x: 142, y: 70 },
      { x: 176, y: 70 },
      { x: 204, y: 20 },
      { x: 232, y: 100 },
      { x: 259, y: 25 },
      { x: 292, y: 70 },
      { x: 320, y: 70 }
    ]
  }
];
