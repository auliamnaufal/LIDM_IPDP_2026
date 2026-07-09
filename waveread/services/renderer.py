from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np


@dataclass(frozen=True)
class RenderedPaths:
    lead_ii_strip: Path
    twelve_lead: Path
    single_lead_zoom: Path


def _safe_id(value: str) -> str:
    return value.replace("/", "_").replace(" ", "_")


def _draw_grid(axis, duration_seconds: float, mv_range: tuple[float, float]) -> None:
    axis.set_xlim(0, duration_seconds)
    axis.set_ylim(*mv_range)
    axis.set_facecolor("#fff7f7")
    axis.set_xticks(np.arange(0, duration_seconds + 0.001, 0.2), minor=False)
    axis.set_xticks(np.arange(0, duration_seconds + 0.001, 0.04), minor=True)
    axis.set_yticks(np.arange(mv_range[0], mv_range[1] + 0.001, 0.5), minor=False)
    axis.set_yticks(np.arange(mv_range[0], mv_range[1] + 0.001, 0.1), minor=True)
    axis.grid(which="major", color="#ef9a9a", linewidth=0.6)
    axis.grid(which="minor", color="#f8d7da", linewidth=0.3)
    axis.tick_params(which="both", bottom=False, left=False, labelbottom=False, labelleft=False)
    for spine in axis.spines.values():
        spine.set_visible(False)


def _save_single(signal: np.ndarray, sampling_rate: int, lead_name: str, output: Path, title: str, seconds: float | None = None) -> None:
    output.parent.mkdir(parents=True, exist_ok=True)
    sample_count = signal.shape[0] if seconds is None else min(signal.shape[0], int(seconds * sampling_rate))
    values = signal[:sample_count]
    x_axis = np.arange(sample_count) / sampling_rate
    fig, axis = plt.subplots(figsize=(10, 3))
    _draw_grid(axis, max(float(x_axis[-1]) if len(x_axis) else 1.0, 1.0), (-2.0, 2.0))
    axis.plot(x_axis, values, color="#0f172a", linewidth=1.0)
    axis.text(0.02, 1.55, title, fontsize=11, weight="bold", color="#0f172a")
    axis.text(0.02, 1.25, "25 mm/s · 10 mm/mV", fontsize=8, color="#475569")
    fig.savefig(output, format="svg", bbox_inches="tight")
    plt.close(fig)


def _save_twelve(signal: np.ndarray, sampling_rate: int, lead_names: list[str], output: Path) -> None:
    output.parent.mkdir(parents=True, exist_ok=True)
    fig, axes = plt.subplots(6, 2, figsize=(12, 10))
    duration = min(signal.shape[0] / sampling_rate, 10.0)
    sample_count = min(signal.shape[0], int(duration * sampling_rate))
    x_axis = np.arange(sample_count) / sampling_rate
    for index, axis in enumerate(axes.flatten()):
        if index >= signal.shape[1]:
            axis.axis("off")
            continue
        _draw_grid(axis, duration, (-2.0, 2.0))
        axis.plot(x_axis, signal[:sample_count, index], color="#0f172a", linewidth=0.8)
        axis.text(0.02, 1.45, lead_names[index], fontsize=9, weight="bold", color="#0f172a")
    fig.suptitle("Twelve-lead educational ECG strip · 25 mm/s · 10 mm/mV", fontsize=12)
    fig.savefig(output, format="svg", bbox_inches="tight")
    plt.close(fig)


def render_case_views(
    signal: np.ndarray,
    lead_names: list[str],
    sampling_rate: int,
    source_dataset: str,
    source_record_id: str,
    output_dir: Path,
) -> RenderedPaths:
    output_dir.mkdir(parents=True, exist_ok=True)
    dataset = _safe_id(source_dataset)
    record_id = _safe_id(source_record_id)
    lead_ii_index = lead_names.index("II") if "II" in lead_names else min(1, signal.shape[1] - 1)
    lead_ii = output_dir / f"{dataset}_{record_id}_lead_ii_strip.svg"
    twelve = output_dir / f"{dataset}_{record_id}_twelve_lead.svg"
    zoom = output_dir / f"{dataset}_{record_id}_single_lead_zoom.svg"
    _save_single(signal[:, lead_ii_index], sampling_rate, lead_names[lead_ii_index], lead_ii, "Lead II")
    _save_twelve(signal, sampling_rate, lead_names, twelve)
    _save_single(signal[:, lead_ii_index], sampling_rate, lead_names[lead_ii_index], zoom, "Lead II zoom", seconds=3.0)
    return RenderedPaths(lead_ii_strip=lead_ii, twelve_lead=twelve, single_lead_zoom=zoom)
