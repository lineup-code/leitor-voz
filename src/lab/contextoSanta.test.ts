import { beforeAll, describe, expect, it } from "vitest";
import { referenciaSantaLaboratorio, type Ajustes } from "./ajustes";
import { pronunciasContextuaisSanta } from "./contextoSanta";
import { iniciarFonemas, ipa, kokoroDeIpa } from "./fonemas";
import type { Motor, ParamsFrase } from "./motores";
import { falar } from "./prosodia";

const casos = [
  ["Eu olho pela janela.", "Eu ólho pela janela."],
  ["Às vezes olho para o céu.", "Às vezes ólho para o céu."],
  ["Eu sempre olho a previsão.", "Eu sempre ólho a previsão."],
  ["Eu fecho o olho esquerdo.", "Eu fecho o olho esquerdo."],
  ["Meu olho arde.", "Meu olho arde."],
  ["Olho por olho.", "Olho por olho."],
  ["A sede da empresa mudou.", "A séde da empresa mudou."],
  ["A nova sede fica no centro.", "A nova séde fica no centro."],
  ["A sede administrativa foi reformada.", "A séde administrativa foi reformada."],
  ["Estou com sede.", "Estou com sede."],
  ["A sede de poder aumentou.", "A sede de poder aumentou."],
  ["A sede da população aumentou.", "A sede da população aumentou."],
  ["Sei a letra de cor.", "Sei a letra de cór."],
  ["Aprendi a sequência de cor.", "Aprendi a sequência de cór."],
  ["Ele sabe tudo de cor e salteado.", "Ele sabe tudo de cór e salteado."],
  ["Escolha uma cor.", "Escolha uma cor."],
  ["Aprendi a usar lápis de cor.", "Aprendi a usar lápis de cor."],
  ["Sei que a camisa é de cor azul.", "Sei que a camisa é de cor azul."],
  ["Aprendi a mudar de cor.", "Aprendi a mudar de cor."],
  ["A forma do bolo é de metal.", "A fôrma do bolo é de metal."],
  ["Antes de assar, unte a forma.", "Antes de assar, unte a fôrma."],
  ["Unte a forma do bolo com manteiga.", "Unte a fôrma do bolo com manteiga."],
  ["Despeje a massa na forma.", "Despeje a massa na fôrma."],
  ["A forma do bolo lembra uma estrela.", "A forma do bolo lembra uma estrela."],
  ["Aprendi uma nova forma de dançar.", "Aprendi uma nova forma de dançar."],
  ["A forma do objeto mudou.", "A forma do objeto mudou."],
  ["Ela forma a equipe.", "Ela forma a equipe."],
  ["A forma do bolo era redonda.", "A forma do bolo era redonda."],
  ["A fôrma do bolo é de metal.", "A fôrma do bolo é de metal."],
  ["As aulas começam agora.", "As aulas começam agora."],
  ["EU OLHO PELA JANELA.", "EU ÓLHO PELA JANELA."],
  ["Eu molho as plantas.", "Eu mólho as plantas."],
  ["Eu sempre molho o pano.", "Eu sempre mólho o pano."],
  ["Ela achou um molho de chaves.", "Ela achou um mólho de chaves."],
  ["O molho de tomate ficou pronto.", "O molho de tomate ficou pronto."],
  ["Molho.", "Molho."],
  ["Ela seca o cabelo.", "Ela séca o cabelo."],
  ["A lavadora seca as roupas.", "A lavadora séca as roupas."],
  ["A seca durou meses.", "A seca durou meses."],
  ["A seca o afetou.", "A seca o afetou."],
  ["A roupa seca está na gaveta.", "A roupa seca está na gaveta."],
  ["Eu zelo pelo material.", "Eu zélo pelo material."],
  ["Eu sempre zelo por elas.", "Eu sempre zélo por elas."],
  ["O zelo com os alunos fez diferença.", "O zelo com os alunos fez diferença."],
  ["O aviso já fora enviado.", "O aviso já fôra enviado."],
  ["A pauta nunca fora aprovada.", "A pauta nunca fôra aprovada."],
  ["Deixe a caixa fora da sala.", "Deixe a caixa fora da sala."],
  ["O gato ficou do lado de fora.", "O gato ficou do lado de fora."],
  ["A polícia cerca o prédio.", "A polícia cérca o prédio."],
  ["A guarda cerca a praça.", "A guarda cérca a praça."],
  ["A cerca do jardim caiu.", "A cerca do jardim caiu."],
  ["Há cerca de dez pessoas.", "Há cerca de dez pessoas."],
  ["O conserto ficou pronto.", "O consêrto ficou pronto."],
  ["Meu conserto durou uma hora.", "Meu consêrto durou uma hora."],
  ["Eu conserto bicicletas.", "Eu conserto bicicletas."],
  ["Eu o conserto amanhã.", "Eu o conserto amanhã."],
  ["O conserto.", "O conserto."],
  ["Fui ao concerto.", "Fui ao concerto."],
  ["O AVISO JÁ FORA ENVIADO.", "O AVISO JÁ FÔRA ENVIADO."],
  ["Ela seca, o cabelo ainda está molhado.", "Ela seca, o cabelo ainda está molhado."],
  ["Eu olho meu olho.", "Eu ólho meu olho."],
  ["Senti sede; a sede da empresa fica aqui.", "Senti sede; a séde da empresa fica aqui."],
] as const;

describe("escolha contextual da Santa", () => {
  it.each(casos)("%s", (frase, esperado) => expect(pronunciasContextuaisSanta(frase)).toBe(esperado));
  it("não disputa o dicionário pessoal nem muda acentos explícitos", () => {
    expect(pronunciasContextuaisSanta("Eu olho pela janela.", { olho: "ôlho" })).toBe("Eu olho pela janela.");
    expect(pronunciasContextuaisSanta("Estou com séde. Eu ôlho pela janela.")).toBe("Estou com séde. Eu ôlho pela janela.");
  });
});

const motor: Motor = {
  sampleRate: 24000,
  async gerar(texto: string, p: ParamsFrase) {
    const t = p.escrita?.(texto) ?? texto;
    const bruto = ipa(t);
    const fonemas = kokoroDeIpa(p.regras?.(bruto, t) ?? bruto);
    return { audio: new Float32Array(960), fonemas };
  },
};

async function trilha(texto: string, a: Ajustes, tipo: "kokoro" | "piper" = "kokoro") {
  return (await falar(texto, a, motor, tipo)).trechos.map(t => t.fonemas).join(" ");
}

describe("pipeline da voz: previsão fonética com espeak real", () => {
  beforeAll(async () => iniciarFonemas());

  const contrastes = [
    ["Eu olho pela janela.", "ˈɔl", "Feche o olho esquerdo.", "ˈol"],
    ["A sede da empresa mudou.", "sˈɛ", "Estou com sede.", "sˈe"],
    ["Sei a letra de cor.", "kˈɔ", "Escolha uma cor.", "kˈo"],
    ["A forma do bolo é de metal.", "fˈo", "A forma do objeto mudou.", "fˈɔ"],
    ["Eu molho as plantas.", "mˈɔl", "O molho de tomate ficou pronto.", "mˈol"],
    ["Ela achou um molho de chaves.", "mˈɔl", "O molho ficou pronto.", "mˈol"],
    ["Ela seca o cabelo.", "sˈɛk", "A seca durou meses.", "sˈek"],
    ["Eu zelo pelo material.", "zˈɛl", "O zelo com os alunos fez diferença.", "zˈel"],
    ["O aviso já fora enviado.", "fˈo", "Deixe a caixa fora da sala.", "fˈɔ"],
    ["A polícia cerca o prédio.", "sˈɛ", "A cerca do jardim caiu.", "sˈe"],
    ["O conserto ficou pronto.", "sˈe", "Eu conserto bicicletas.", "sˈɛ"],
  ] as const;

  for (const sotaque of ["neutro", "carioca", "paulistano"] as const) {
    it.each(contrastes)("preserva os dois sentidos de %s no perfil " + sotaque, async (frase, alvo, controle, vogal) => {
      const a = referenciaSantaLaboratorio(sotaque);
      expect(await trilha(frase, a)).toContain(alvo);
      expect(await trilha(controle, a)).toContain(vogal);
    });
  }

  it("preserva agora e a convenção anterior dos porquês", async () => {
    const a = referenciaSantaLaboratorio();
    expect(await trilha("As aulas começam agora.", a)).toContain("aɡˈɔ");
    expect(await trilha("Porque você foi?", a)).not.toContain("kˈe");
    expect(await trilha("Fui porque quis.", a)).toContain("kˈe");
  });

  it("respeita a escolha da pessoa antes do contexto", async () => {
    const a = { ...referenciaSantaLaboratorio(), pronuncias: "olho = ôlho\nsede = sêde\ncor = côr\nforma = fórma" };
    expect(await trilha("Eu olho pela janela.", a)).toContain("ˈol");
    expect(await trilha("A sede da empresa mudou.", a)).toContain("sˈe");
    expect(await trilha("Sei a letra de cor.", a)).toContain("kˈo");
    expect(await trilha("A forma do bolo é de metal.", a)).toContain("fˈɔ");
  });

  it("respeita preferências pessoais neste lote", async () => {
    const a = { ...referenciaSantaLaboratorio(), pronuncias: "molho = môlho\nseca = sêca\nzelo = zêlo\nfora = fóra\ncerca = cêrca\nconserto = consérto" };
    const casos = [
      ["Eu molho as plantas.", "mˈol"], ["Ela seca o cabelo.", "sˈek"],
      ["Eu zelo pelo material.", "zˈel"], ["O aviso já fora enviado.", "fˈɔ"],
      ["A polícia cerca o prédio.", "sˈe"], ["O conserto ficou pronto.", "sˈɛ"],
    ] as const;
    for (const [frase, esperado] of casos) expect(await trilha(frase, a)).toContain(esperado);
  });

  it("não injeta a regra em outra voz, Piper ou no modo brasileiro desativado", async () => {
    const a = referenciaSantaLaboratorio();
    const neutro = "Sei a letra de cor.";
    expect(await trilha(neutro, { ...a, voz: "kokoro-alex" })).toContain("kˈo");
    expect(await trilha(neutro, a, "piper")).toContain("kˈo");
    expect(await trilha(neutro, { ...a, brasileiro: 0 })).toContain("kˈo");
  });

  const intactos = [
    ["O acordo foi assinado.", "akˈo"], ["Eu acordo cedo.", "akˈɔ"],
    ["O almoço está pronto.", "mˈo"], ["Eu almoço ao meio-dia.", "mˈɔ"],
    ["O café tem gosto forte.", "ɡˈo"], ["Eu gosto de café.", "ɡˈɔ"],
    ["O jogo terminou.", "ʒˈo"], ["Eu jogo aos sábados.", "ʒˈɔ"],
    ["Vamos colher as frutas.", "jˈe"], ["Pegue uma colher.", "jˈɛ"],
  ] as const;
  it.each(intactos)("mantém a leitura já correta em %s", async (frase, marca) => {
    expect(await trilha(frase, referenciaSantaLaboratorio())).toContain(marca);
  });
});
