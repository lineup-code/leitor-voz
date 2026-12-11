import { afterEach, describe, expect, it, vi } from "vitest";
import { chavePersistencia } from "./modoSanta";
import { loadText, saveText } from "./store";
import { ajustesIniciaisLaboratorio, aplicarPredefinicao, PADRAO } from "./lab/ajustes";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("homologação Santa", () => {
  it("começa os dois lados na referência aprovada", () => {
    const ref = aplicarPredefinicao(PADRAO, "referencia");
    expect(ajustesIniciaisLaboratorio(true, "a")).toEqual(ref);
    expect(ajustesIniciaisLaboratorio(true, "b")).toEqual(ref);
  });

  it("preserva ajustes da homologação sem restaurar outra voz", () => {
    expect(ajustesIniciaisLaboratorio(true, "b", { voz: "piper-faber", sotaque: "carioca" }))
      .toMatchObject({ voz: "kokoro-santa", sotaque: "carioca" });
    expect(ajustesIniciaisLaboratorio(false, "a").voz).toBe(PADRAO.voz);
    expect(ajustesIniciaisLaboratorio(false, "b").voz).toBe("piper-faber");
  });

  it("não lê nem sobrescreve o texto da produção mesmo na mesma origem", () => {
    const dados = new Map<string, string>();
    vi.stubGlobal("localStorage", { getItem: (k: string) => dados.get(k), setItem: (k: string, v: string) => dados.set(k, v) });
    vi.stubEnv("MODE", "production");
    saveText("Produção");
    expect(chavePersistencia("lab-voz:v1")).toBe("lab-voz:v1");
    vi.stubEnv("MODE", "santa");
    expect(chavePersistencia("lab-voz:v1")).toBe("homologacao-santa:lab-voz:v1");
    expect(loadText()).toBeNull();
    saveText("Homologação");
    expect(loadText()).toBe("Homologação");
    vi.stubEnv("MODE", "production");
    expect(loadText()).toBe("Produção");
  });
});
