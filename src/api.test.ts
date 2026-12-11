import { afterEach, describe, expect, it, vi } from "vitest";
import { analyze, getElevenVoices, getEngines, speak } from "./api";
import { PERSONAS_PADRAO } from "../shared/persona";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("API no leitor", () => {
  it("não consulta servidor nem chama provedores no modo Santa", async () => {
    vi.stubEnv("MODE", "santa");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await expect(getEngines()).resolves.toBeNull();
    await expect(getElevenVoices()).rejects.toThrow("Serviços remotos desativados");
    await expect(speak({ engine: "openai", text: "Frase sintética.", persona: PERSONAS_PADRAO[0] }))
      .rejects.toThrow("Serviços remotos desativados");
    await expect(analyze("Frase sintética.")).rejects.toThrow("Serviços remotos desativados");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("preserva a consulta de capacidades no modo normal, usando resposta simulada", async () => {
    vi.stubEnv("MODE", "production");
    const capacidades = { openai: false, elevenlabs: false, gemini: false, analise: null, accessCodeRequired: false };
    const fetchMock = vi.fn().mockResolvedValue(Response.json(capacidades));
    vi.stubGlobal("fetch", fetchMock);
    await expect(getEngines()).resolves.toEqual(capacidades);
    expect(fetchMock).toHaveBeenCalledWith("/api/engines", undefined);
  });
});
