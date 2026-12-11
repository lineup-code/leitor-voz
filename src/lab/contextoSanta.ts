/** Desambiguação conservadora para a Santa. Acentos internos não modificam o texto do editor. */
const ARTIGO = new Set(["a", "uma", "essa", "esta", "na", "da", "nesta", "nessa"]);
const UTENSILIO = new Set(["bolo", "pão", "torta", "pudim", "biscoito"]);
const RECIPIENTE = new Set(["unte", "untar", "enfarinhe", "enfarinhar", "forre", "forrar"]);
const CONTEUDO = new Set(["massa", "mistura", "receita"]);
const VAZAR = new Set(["despeje", "despejar", "coloque", "colocar", "ponha", "pôr"]);
const MATERIAL = new Set(["metal", "silicone", "alumínio", "inox"]);
const ORGANIZACAO = new Set(["empresa", "companhia", "instituição", "associação", "clube", "organização", "prefeitura", "equipe", "instituto"]);
const ADVERBIO = new Set(["sempre", "nunca", "só", "apenas", "também", "ainda", "já", "não", "geralmente", "normalmente"]);
const DIRECAO = new Set(["para", "pela", "pelo", "pelas", "pelos"]);
const MEMORIA = new Set(["sei", "sabe", "sabem", "sabia", "sabíamos", "sabiam", "soube", "aprendi", "aprendeu", "aprender", "aprendemos", "decorei", "decorou", "decorar", "decoramos", "recitei", "recitou", "recitar", "recitamos"]);
const EXPRESSAO_COR = new Set(["lápis", "caneta", "giz", "tinta", "corante", "tom", "tons", "pigmento", "pele", "cabelo", "camisa", "vestido", "parede"]);
const CONTINUA_MEMORIA = new Set(["e", "mas", "a", "o", "as", "os", "toda", "todo", "até", "desde", "há", "faz", "sem", "também", "ainda", "hoje", "ontem", "agora"]);

function alvo(w: string, a: string[], b: string[]): string | undefined {
  const anterior = a.at(-1);
  const ultimo = anterior ?? "";
  switch (w) {
    case "olho": {
      let sujeito = a.length - 1;
      while (sujeito >= 0 && ADVERBIO.has(a[sujeito])) sujeito--;
      if (a[sujeito] === "eu" && a.length - 1 - sujeito <= 3) return "ólho";
      const inicio = !a.length || a.every((s) => ADVERBIO.has(s)) || a.join(" ") === "às vezes";
      return inicio && DIRECAO.has(b[0]) ? "ólho" : undefined;
    }
    case "sede": {
      if (b[0] === "por" || b[0] === "de") return undefined;
      if (["administrativa", "social", "regional", "municipal", "nacional", "oficial", "principal", "central"].includes(b[0])) return "séde";
      if ((b[0] === "da" || b[0] === "do") && ORGANIZACAO.has(b[1]) && !["de", "por"].includes(b[2])) return "séde";
      if (ARTIGO.has(ultimo) && (b[0] === "fica" || b[0] === "ficava") && ["em", "no", "na", "perto", "longe"].includes(b[1])) return "séde";
      if (ultimo === "nova" && ARTIGO.has(a.at(-2) ?? "") && (b[0] === "fica" || b[0] === "ficava")) return "séde";
      return undefined;
    }
    case "cor": {
      if (anterior !== "de" || (b.length && !CONTINUA_MEMORIA.has(b[0])) || EXPRESSAO_COR.has(a.at(-2) ?? "")) return undefined;
      if (b[0] === "e" && b[1] === "salteado") return "cór";
      // Evita ler a construção cromática (ex.: "aprendi a mudar de cor") como "de memória".
      return a.slice(-7, -1).some((s) => MEMORIA.has(s)) &&
        !a.slice(-6, -1).some((s) => ["mudar", "mudou", "trocar", "trocou", "pintar", "misturar", "combinar", "tingir"].includes(s)) ? "cór" : undefined;
    }
    case "forma": {
      if (!ARTIGO.has(ultimo)) return undefined;
      const temComplemento = ["de", "do", "da"].includes(b[0]);
      const complementoDeCulinaria = UTENSILIO.has(b[1]) || MATERIAL.has(b[1]);
      if (RECIPIENTE.has(a.at(-2) ?? "") && (!temComplemento || complementoDeCulinaria)) return "fôrma";
      const colocarMassa = ultimo === "na" && a.slice(-7, -1).some((s) => VAZAR.has(s)) &&
        a.slice(-5, -1).some((s) => CONTEUDO.has(s)) && (!temComplemento || complementoDeCulinaria);
      const resto = b[0] === "de" || b[0] === "do" || b[0] === "da" ? (UTENSILIO.has(b[1]) ? b.slice(2) : []) : b;
      const feitaDe = ["é", "era"].includes(resto[0]) && resto[1] === "de" && MATERIAL.has(resto[2]);
      const material = ["feita", "fabricada"].includes(resto[0]) && resto[1] === "de" && MATERIAL.has(resto[2]);
      return colocarMassa || feitaDe || material ? "fôrma" : undefined;
    }
  }
}

/**
 * Opera por oração delimitada por pontuação. Quando não há pista inequívoca,
 * devolve a grafia original ao pipeline legado; não adivinha o sentido.
 */
export function pronunciasContextuaisSanta(texto: string, pessoais: Readonly<Record<string, string>> = {}): string {
  if (!/(?:olho|sede|cor|forma)/iu.test(texto)) return texto;
  return texto.replace(/[^.!?…\n\r,;:]+/gu, (parte) => {
    const palavras = [...parte.matchAll(/[\p{L}\p{M}]+/gu)];
    const minusculas = palavras.map(([s]) => s.normalize("NFC").toLocaleLowerCase("pt-BR"));
    let pos = 0;
    return parte.replace(/[\p{L}\p{M}]+/gu, (original) => {
      const i = pos++, w = minusculas[i];
      if (w !== "olho" && w !== "sede" && w !== "cor" && w !== "forma") return original;
      if (Object.hasOwn(pessoais, w)) return original;
      const novo = alvo(w, minusculas.slice(Math.max(0, i - 8), i), minusculas.slice(i + 1, i + 7));
      if (!novo) return original;
      if (original === original.toUpperCase()) return novo.toUpperCase();
      return original[0] === original[0].toUpperCase() ? novo[0].toUpperCase() + novo.slice(1) : novo;
    });
  });
}
