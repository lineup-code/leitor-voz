import { describe, expect, it } from "vitest";
import corpus from "../../docs/santa/corpus.v1.json";
import { VOZ_LOCAL_PADRAO } from "../localPersona";

describe("corpus sintético da Santa", () => {
  it("mantém versão, voz, identificadores únicos e grupos equilibrados", () => {
    expect(corpus.versao).toBe(1);
    expect(corpus.voz).toBe(VOZ_LOCAL_PADRAO);
    expect(new Set(corpus.casos.map(({ id }) => id)).size).toBe(24);
    for (const grupo of ["regressao", "investigacao", "controle"]) {
      expect(corpus.casos.filter((caso) => caso.grupo === grupo)).toHaveLength(8);
    }
  });

  it("faz cada anotação apontar para um alvo presente na frase", () => {
    for (const caso of corpus.casos) {
      expect(caso.observacao.trim().length).toBeGreaterThan(0);
      expect(caso.frase.toLocaleLowerCase("pt-BR")).toContain(caso.alvo.toLocaleLowerCase("pt-BR"));
    }
  });
});
