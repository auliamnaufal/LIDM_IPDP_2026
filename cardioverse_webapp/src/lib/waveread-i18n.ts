export const WAVEREAD_DISCLAIMER_ID =
  "Hanya untuk simulasi pendidikan. Bukan untuk diagnosis klinis.";

const translations: Record<string, string> = {
  normal_ecg: "EKG normal",
  myocardial_infarction_pattern: "Pola infark miokard",
  st_t_wave_abnormality: "Kelainan gelombang ST/T",
  conduction_disturbance: "Gangguan konduksi",
  hypertrophy: "Hipertrofi",
  atrial_fibrillation: "Fibrilasi atrium",
  sinus_bradycardia: "Bradikardia sinus",
  sinus_tachycardia: "Takikardia sinus",
  premature_ventricular_complex: "Kompleks ventrikel prematur",
  other_arrhythmia: "Aritmia lainnya",
  unknown_or_unmapped: "Belum terpetakan",
  rhythm_regular_question: "Regularitas irama",
  p_wave_question: "Identifikasi gelombang P",
  qrs_width_question: "Lebar kompleks QRS",
  rate_estimation_question: "Estimasi frekuensi",
  final_interpretation_question: "Interpretasi akhir",
  emergency_recognition_question: "Pengenalan kondisi emergensi",
  rate_calculation: "Perhitungan frekuensi",
  rhythm_regular: "Regularitas irama",
  p_wave_identification: "Identifikasi gelombang P",
  pr_interval: "Interval PR",
  qrs_width: "Lebar kompleks QRS",
  st_segment: "Segmen ST",
  t_wave: "Gelombang T",
  final_interpretation: "Interpretasi akhir",
  emergency_recognition: "Pengenalan kondisi emergensi",
  "Is the R-R rhythm regular?": "Apakah interval R-R teratur?",
  "Are consistent P waves visible before each QRS complex?":
    "Apakah gelombang P yang konsisten terlihat sebelum setiap kompleks QRS?",
  "Is the QRS complex narrow or wide?":
    "Apakah kompleks QRS sempit atau lebar?",
  "Which rate category best fits this strip?":
    "Kategori frekuensi mana yang paling sesuai dengan strip ini?",
  "Which source-label educational category best matches this case?":
    "Kategori edukasional berdasarkan label sumber mana yang paling sesuai?",
  "Does this source label require emergency-pattern recognition practice?":
    "Apakah label sumber ini memerlukan latihan mengenali pola emergensi?",
  Yes: "Ya",
  No: "Tidak",
  Unclear: "Tidak jelas",
  Regular: "Teratur",
  Irregular: "Tidak teratur",
  Narrow: "Sempit",
  Wide: "Lebar",
  Bradycardic: "Bradikardia",
  Normal: "Normal",
  Tachycardic: "Takikardia",
  "Review source label": "Tinjau label sumber",
};

const explanations: Record<string, string> = {
  atrial_fibrillation:
    "Penjelasan edukasional: Irama ini umumnya berkaitan dengan interval R-R yang tidak teratur dan tidak adanya gelombang P yang konsisten. Tinjau regularitas irama dan identifikasi gelombang P.",
  normal_ecg:
    "Penjelasan edukasional: EKG ini diberi label normal oleh dataset sumber. Latih pemeriksaan frekuensi, regularitas, gelombang P, interval PR, dan lebar QRS.",
  myocardial_infarction_pattern:
    "Penjelasan edukasional: Dataset sumber memberi label pola infark miokard pada EKG ini. Tinjau segmen ST, gelombang T, dan pengenalan kondisi emergensi.",
  st_t_wave_abnormality:
    "Penjelasan edukasional: Dataset sumber memberi label kelainan ST/T pada EKG ini. Tinjau morfologi segmen ST dan gelombang T.",
  conduction_disturbance:
    "Penjelasan edukasional: Dataset sumber memberi label gangguan konduksi pada EKG ini. Tinjau interval PR dan lebar kompleks QRS.",
  hypertrophy:
    "Penjelasan edukasional: Dataset sumber memberi label hipertrofi pada EKG ini. Tinjau voltase dan morfologi kompleks QRS.",
  sinus_bradycardia:
    "Penjelasan edukasional: Dataset sumber memberi label bradikardia sinus pada EKG ini. Tinjau frekuensi, regularitas, dan gelombang P.",
  sinus_tachycardia:
    "Penjelasan edukasional: Dataset sumber memberi label takikardia sinus pada EKG ini. Tinjau frekuensi, regularitas, dan gelombang P.",
  premature_ventricular_complex:
    "Penjelasan edukasional: Dataset sumber memberi label kompleks ventrikel prematur pada EKG ini. Tinjau regularitas irama dan lebar QRS.",
  other_arrhythmia:
    "Penjelasan edukasional: Dataset sumber memberi label aritmia lainnya pada EKG ini. Tinjau regularitas irama, gelombang P, dan interpretasi akhir.",
  unknown_or_unmapped:
    "Penjelasan edukasional: Label kasus ini belum dipetakan ke kategori pemula. Gunakan kasus ini untuk melatih interpretasi terstruktur.",
};

export function translateWavereadText(value: string) {
  const translated = translations[value];
  if (translated) {
    return translated;
  }

  const humanized = value.replaceAll("_", " ").trim();
  return humanized
    ? `${humanized.charAt(0).toUpperCase()}${humanized.slice(1)}`
    : value;
}

export function translateWavereadExplanation(primaryLabel: string) {
  return (
    explanations[primaryLabel] ??
    `Penjelasan edukasional: Dataset sumber memberi label ${translateWavereadText(primaryLabel).toLowerCase()} pada EKG ini.`
  );
}
