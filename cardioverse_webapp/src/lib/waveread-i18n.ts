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
  lead_identification_question: "Identifikasi lead",
  paper_speed_question: "Kecepatan kertas",
  gain_calibration_question: "Kalibrasi gain",
  source_dataset_question: "Sumber dataset",
  rhythm_annotation_question: "Ritme berdasarkan anotasi",
  rate_annotation_question: "Frekuensi berdasarkan anotasi",
  conduction_annotation_question: "Gangguan konduksi",
  mi_pattern_annotation_question: "Pola infark miokard",
  st_t_annotation_question: "Temuan ST/T",
  hypertrophy_annotation_question: "Temuan hipertrofi",
  pacemaker_question: "Pengenalan pacemaker",
  extra_beats_question: "Pengenalan denyut ekstra",
  rate_calculation: "Perhitungan frekuensi",
  rhythm_regular: "Regularitas irama",
  p_wave_identification: "Identifikasi gelombang P",
  pr_interval: "Interval PR",
  qrs_width: "Lebar kompleks QRS",
  st_segment: "Segmen ST",
  t_wave: "Gelombang T",
  final_interpretation: "Interpretasi akhir",
  emergency_recognition: "Pengenalan kondisi emergensi",
  lead_identification: "Identifikasi lead",
  paper_speed: "Kecepatan kertas",
  gain_calibration: "Kalibrasi gain",
  source_provenance: "Sumber dataset",
  rhythm_identification: "Identifikasi ritme",
  conduction_classification: "Klasifikasi gangguan konduksi",
  mi_localization: "Lokalisasi pola infark",
  st_t_interpretation: "Interpretasi ST/T",
  hypertrophy_recognition: "Pengenalan hipertrofi",
  pacemaker_recognition: "Pengenalan pacemaker",
  ectopy_recognition: "Pengenalan denyut ektopik",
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
  "Which lead is displayed in this strip?":
    "Lead mana yang ditampilkan pada strip ini?",
  "What paper speed is used for this rendered strip?":
    "Berapa kecepatan kertas yang digunakan pada strip ini?",
  "What gain is used for this rendered strip?":
    "Berapa gain yang digunakan pada strip ini?",
  "Which source dataset provides this ECG case?":
    "Dataset sumber mana yang menyediakan kasus EKG ini?",
  "Which rhythm is annotated by the source dataset?":
    "Ritme apa yang dianotasi oleh dataset sumber?",
  "Which rate category is annotated by the source dataset?":
    "Kategori frekuensi apa yang dianotasi oleh dataset sumber?",
  "Which conduction finding is annotated by the source dataset?":
    "Temuan konduksi apa yang dianotasi oleh dataset sumber?",
  "Which myocardial infarction pattern is annotated by the source dataset?":
    "Pola infark miokard apa yang dianotasi oleh dataset sumber?",
  "Which ST/T finding is annotated by the source dataset?":
    "Temuan ST/T apa yang dianotasi oleh dataset sumber?",
  "Which hypertrophy finding is annotated by the source dataset?":
    "Temuan hipertrofi apa yang dianotasi oleh dataset sumber?",
  "Does the source metadata indicate a pacemaker?":
    "Apakah metadata sumber menunjukkan adanya pacemaker?",
  "Does the source metadata indicate extra beats?":
    "Apakah metadata sumber menunjukkan denyut ekstra?",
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
  "sinus rhythm": "Irama sinus",
  "atrial fibrillation": "Fibrilasi atrium",
  "atrial flutter": "Flutter atrium",
  "sinus arrhythmia": "Aritmia sinus",
  "first degree AV block": "Blok AV derajat satu",
  "incomplete right bundle branch block": "Blok cabang berkas kanan inkomplet",
  "complete right bundle branch block": "Blok cabang berkas kanan komplet",
  "left anterior fascicular block": "Blok fasikulus anterior kiri",
  "anterior myocardial infarction": "Infark miokard anterior",
  "inferior myocardial infarction": "Infark miokard inferior",
  "lateral myocardial infarction": "Infark miokard lateral",
  "anteroseptal myocardial infarction": "Infark miokard anteroseptal",
  "non-specific ST changes": "Perubahan ST nonspesifik",
  "non-diagnostic T abnormalities": "Kelainan gelombang T nondiagnostik",
  "digitalis-effect": "Efek digitalis",
  "non-specific ischemic": "Iskemia nonspesifik",
  "left ventricular hypertrophy": "Hipertrofi ventrikel kiri",
  "right ventricular hypertrophy": "Hipertrofi ventrikel kanan",
  "right atrial overload/enlargement": "Beban atau pembesaran atrium kanan",
  "left atrial overload/enlargement": "Beban atau pembesaran atrium kiri",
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
