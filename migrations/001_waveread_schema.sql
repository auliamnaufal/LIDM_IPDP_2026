CREATE TABLE IF NOT EXISTS ecg_sources (
  id INTEGER PRIMARY KEY,
  name VARCHAR(120) NOT NULL UNIQUE,
  citation TEXT NOT NULL,
  license TEXT NOT NULL,
  source_url_or_reference TEXT NOT NULL,
  created_at DATETIME NOT NULL
);

CREATE TABLE IF NOT EXISTS ecg_cases (
  id INTEGER PRIMARY KEY,
  source_id INTEGER NOT NULL REFERENCES ecg_sources(id),
  source_dataset VARCHAR(80) NOT NULL,
  source_record_id VARCHAR(80) NOT NULL,
  patient_age INTEGER,
  patient_sex VARCHAR(40),
  sampling_rate INTEGER NOT NULL,
  duration_seconds FLOAT NOT NULL,
  lead_count INTEGER NOT NULL,
  primary_label VARCHAR(120) NOT NULL,
  secondary_labels_json TEXT NOT NULL,
  difficulty_level INTEGER,
  skill_tags_json TEXT NOT NULL,
  explanation TEXT NOT NULL,
  signal_path TEXT,
  lead_ii_strip_path TEXT,
  twelve_lead_path TEXT,
  single_lead_zoom_path TEXT,
  is_expert_validated BOOLEAN NOT NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  CONSTRAINT uq_ecg_case_source_record UNIQUE (source_dataset, source_record_id)
);

CREATE TABLE IF NOT EXISTS waveread_questions (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES ecg_cases(id),
  question_type VARCHAR(120) NOT NULL,
  prompt TEXT NOT NULL,
  correct_answer_json TEXT NOT NULL,
  options_json TEXT NOT NULL,
  rubric_json TEXT NOT NULL,
  skill_tags_json TEXT NOT NULL,
  difficulty_level INTEGER,
  created_at DATETIME NOT NULL
);

CREATE TABLE IF NOT EXISTS waveread_attempts (
  id INTEGER PRIMARY KEY,
  user_id VARCHAR(120) NOT NULL,
  case_id INTEGER NOT NULL REFERENCES ecg_cases(id),
  question_id INTEGER NOT NULL REFERENCES waveread_questions(id),
  answer_json TEXT NOT NULL,
  score INTEGER NOT NULL,
  is_correct BOOLEAN NOT NULL,
  error_tags_json TEXT NOT NULL,
  response_time_seconds INTEGER,
  created_at DATETIME NOT NULL
);

CREATE TABLE IF NOT EXISTS waveread_mastery (
  id INTEGER PRIMARY KEY,
  user_id VARCHAR(120) NOT NULL,
  skill_tag VARCHAR(120) NOT NULL,
  mastery_score FLOAT NOT NULL,
  attempts_count INTEGER NOT NULL,
  correct_count INTEGER NOT NULL,
  last_attempt_at DATETIME,
  updated_at DATETIME NOT NULL,
  CONSTRAINT uq_waveread_mastery_user_skill UNIQUE (user_id, skill_tag)
);
