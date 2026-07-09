from __future__ import annotations

from datetime import datetime, timezone

from sqlalchemy import Boolean, DateTime, Float, ForeignKey, Integer, String, Text, UniqueConstraint
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


def utc_now() -> datetime:
    return datetime.now(timezone.utc)


class Base(DeclarativeBase):
    pass


class EcgSource(Base):
    __tablename__ = "ecg_sources"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    name: Mapped[str] = mapped_column(String(120), unique=True, nullable=False)
    citation: Mapped[str] = mapped_column(Text, nullable=False)
    license: Mapped[str] = mapped_column(Text, nullable=False)
    source_url_or_reference: Mapped[str] = mapped_column(Text, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, nullable=False)

    cases: Mapped[list["EcgCase"]] = relationship(back_populates="source")


class EcgCase(Base):
    __tablename__ = "ecg_cases"
    __table_args__ = (UniqueConstraint("source_dataset", "source_record_id", name="uq_ecg_case_source_record"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    source_id: Mapped[int] = mapped_column(ForeignKey("ecg_sources.id"), nullable=False)
    source_dataset: Mapped[str] = mapped_column(String(80), nullable=False)
    source_record_id: Mapped[str] = mapped_column(String(80), nullable=False)
    patient_age: Mapped[int | None] = mapped_column(Integer, nullable=True)
    patient_sex: Mapped[str | None] = mapped_column(String(40), nullable=True)
    sampling_rate: Mapped[int] = mapped_column(Integer, nullable=False)
    duration_seconds: Mapped[float] = mapped_column(Float, nullable=False)
    lead_count: Mapped[int] = mapped_column(Integer, nullable=False)
    primary_label: Mapped[str] = mapped_column(String(120), nullable=False)
    secondary_labels_json: Mapped[str] = mapped_column(Text, nullable=False, default="[]")
    difficulty_level: Mapped[int | None] = mapped_column(Integer, nullable=True)
    skill_tags_json: Mapped[str] = mapped_column(Text, nullable=False, default="[]")
    explanation: Mapped[str] = mapped_column(Text, nullable=False)
    signal_path: Mapped[str | None] = mapped_column(Text, nullable=True)
    lead_ii_strip_path: Mapped[str | None] = mapped_column(Text, nullable=True)
    twelve_lead_path: Mapped[str | None] = mapped_column(Text, nullable=True)
    single_lead_zoom_path: Mapped[str | None] = mapped_column(Text, nullable=True)
    is_expert_validated: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, onupdate=utc_now, nullable=False)

    source: Mapped[EcgSource] = relationship(back_populates="cases")
    questions: Mapped[list["WavereadQuestion"]] = relationship(back_populates="case")


class WavereadQuestion(Base):
    __tablename__ = "waveread_questions"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    case_id: Mapped[int] = mapped_column(ForeignKey("ecg_cases.id"), nullable=False)
    question_type: Mapped[str] = mapped_column(String(120), nullable=False)
    prompt: Mapped[str] = mapped_column(Text, nullable=False)
    correct_answer_json: Mapped[str] = mapped_column(Text, nullable=False)
    options_json: Mapped[str] = mapped_column(Text, nullable=False)
    rubric_json: Mapped[str] = mapped_column(Text, nullable=False)
    skill_tags_json: Mapped[str] = mapped_column(Text, nullable=False)
    difficulty_level: Mapped[int | None] = mapped_column(Integer, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, nullable=False)

    case: Mapped[EcgCase] = relationship(back_populates="questions")


class WavereadAttempt(Base):
    __tablename__ = "waveread_attempts"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    user_id: Mapped[str] = mapped_column(String(120), nullable=False)
    case_id: Mapped[int] = mapped_column(ForeignKey("ecg_cases.id"), nullable=False)
    question_id: Mapped[int] = mapped_column(ForeignKey("waveread_questions.id"), nullable=False)
    answer_json: Mapped[str] = mapped_column(Text, nullable=False)
    score: Mapped[int] = mapped_column(Integer, nullable=False)
    is_correct: Mapped[bool] = mapped_column(Boolean, nullable=False)
    error_tags_json: Mapped[str] = mapped_column(Text, nullable=False)
    response_time_seconds: Mapped[int | None] = mapped_column(Integer, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, nullable=False)


class WavereadMastery(Base):
    __tablename__ = "waveread_mastery"
    __table_args__ = (UniqueConstraint("user_id", "skill_tag", name="uq_waveread_mastery_user_skill"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    user_id: Mapped[str] = mapped_column(String(120), nullable=False)
    skill_tag: Mapped[str] = mapped_column(String(120), nullable=False)
    mastery_score: Mapped[float] = mapped_column(Float, nullable=False, default=0.5)
    attempts_count: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    correct_count: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    last_attempt_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, onupdate=utc_now, nullable=False)
