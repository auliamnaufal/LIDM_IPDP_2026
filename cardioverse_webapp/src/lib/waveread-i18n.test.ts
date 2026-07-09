import {
  translateWavereadExplanation,
  translateWavereadText,
  WAVEREAD_DISCLAIMER_ID,
} from "./waveread-i18n";

describe("WAVEREAD Indonesian localization", () => {
  it("translates ontology labels, question types, prompts, options, and skill tags", () => {
    expect(translateWavereadText("normal_ecg")).toBe("EKG normal");
    expect(translateWavereadText("rhythm_regular_question")).toBe(
      "Regularitas irama",
    );
    expect(translateWavereadText("Is the R-R rhythm regular?")).toBe(
      "Apakah interval R-R teratur?",
    );
    expect(translateWavereadText("Irregular")).toBe("Tidak teratur");
    expect(translateWavereadText("rhythm_regular")).toBe(
      "Regularitas irama",
    );
  });

  it("returns deterministic Indonesian educational explanations", () => {
    expect(translateWavereadExplanation("atrial_fibrillation")).toContain(
      "interval R-R yang tidak teratur",
    );
    expect(translateWavereadExplanation("normal_ecg")).toContain(
      "diberi label normal",
    );
    expect(WAVEREAD_DISCLAIMER_ID).toBe(
      "Hanya untuk simulasi pendidikan. Bukan untuk diagnosis klinis.",
    );
  });

  it("humanizes unknown identifiers without exposing underscores", () => {
    expect(translateWavereadText("new_skill_tag")).toBe("New skill tag");
  });
});
