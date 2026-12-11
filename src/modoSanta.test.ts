import { afterEach, describe, expect, it, vi } from "vitest";
import { chavePersistencia, modoSanta, modoSantaLaboratorio } from "./modoSanta";
import { loadText, saveText } from "./store";
import { ajustesIniciaisLaboratorio, aplicarPredefinicao, aplicarPredefinicaoLaboratorio, PADRAO, referenciaSantaLaboratorio } from "./lab/ajustes";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("homologação Santa", () => {
  it("ativa a Santa pela URL só no laboratório, sem trocar o modo do leitor", () => {
    vi.stubEnv("MODE", "production");
    expect(modoSantaLaboratorio("?modo=santa")).toBe(true);
    expect(modoSantaLaboratorio("")).toBe(false);
    expect(modoSantaLaboratorio("?modo=outro")).toBe(false);
    expect(modoSanta()).toBe(false);
    expect(chavePersistencia("lab-voz:v1", modoSantaLaboratorio("?modo=santa"))).toBe("homologacao-santa:lab-voz:v1");
    expect(chavePersistencia("lab-voz:v1", modoSantaLaboratorio(""))).toBe("lab-voz:v1");
    vi.stubEnv("MODE", "santa");
    expect(modoSantaLaboratorio("")).toBe(true);
  });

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

  it("restaura a Santa aprovada sem herdar ajustes e dicionário de uma sessão anterior", () => {
    const ajustada = {
      ...referenciaSantaLaboratorio("carioca"), brasileiro: 0, vogais: 2,
      nitidezS: 0, pronuncias: "pasta = teste", usarMarcacoes: false,
    };
    const limpa = aplicarPredefinicaoLaboratorio(ajustada, "referencia", true);
    expect(limpa).toEqual(referenciaSantaLaboratorio());
    expect(limpa).toMatchObject({
      voz: "kokoro-santa", sotaque: "neutro", brasileiro: 1, vogais: 0, nitidezS: 1,
      pronuncias: "", usarMarcacoes: true, doador: "am_michael", velocidade: 0.9,
      tom: 1.3, expressividade: 0.15, pausas: 1.3, timbre: 0.6,
    });
    expect(aplicarPredefinicaoLaboratorio(ajustada, "referencia", false)).toEqual(aplicarPredefinicao(ajustada, "referencia"));
  });

  it("varia somente o sotaque nas comparações regionais da referência", () => {
    const base = referenciaSantaLaboratorio();
    for (const sotaque of ["carioca", "paulistano"] as const) {
      expect(referenciaSantaLaboratorio(sotaque)).toEqual({ ...base, sotaque });
    }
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
