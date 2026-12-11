# Plano de dicção da Santa · LV-TECH-01 v2.4

## Objetivo e limites

Melhorar a inteligibilidade da voz Santa em português brasileiro, usando a voz local aprovada como referência de identidade. Gravar, analisar e comparar amostras em bancada de desenvolvimento, independentemente dos painéis A/B. Agentes podem testar o motor local, medir e escutar casos sintéticos autorizados; não entram na síntese ou na reprodução para usuários. Sem geração por API remota, chaves novas, alterações no motor de produção ou publicação nesta etapa.

**Referência original do produto** = Santa madura como aprovada, no commit fixado, com regras e ajustes vigentes. Não é a mesma coisa que o Kokoro bruto. Se necessário, uma leitura diagnóstica com o tratamento brasileiro desligado pode ajudar a localizar a origem de um efeito; não substitui a referência nem representa o alvo.

## Três recortes, não três padrões de correção

| Recorte | Definição de trabalho | Verificações |
|---|---|---|
| Padrão editorial pt-BR | Referência brasileira clara, com o sotaque sem ajuste regional explícito no produto. Não existe sotaque sem marcas nem uma única pronúncia correta. | Identidade da Santa, palavra reconhecível, tônica, vogais, nasalização, sílabas finais e clareza em texto corrido. |
| Rio de Janeiro, capital | Perfil carioca selecionável, avaliado em contextos definidos. | Testar /s/ no fim de sílaba antes de consoante surda e sonora, ligação antes de vogal e /r/ em coda. Não aplicar chiado a todo S, nem tratar uma realização do R como obrigatória. |
| São Paulo, capital | Perfil paulistano selecionável. Não representa todo o estado nem todos os falantes da metrópole. | Contrastar /s/ alveolar com outros resultados nos contextos selecionados; analisar /r/ em coda sem excluir variantes atestadas. Em /t,d/ antes de [i], registrar a variação em vez de exigir uma realização única. |

Não corrigir a escrita só para fabricar sotaque; se uma entrada fonética temporária for usada para demonstrar uma hipótese, guardar o texto canônico ao lado. Distinguir **erro de inteligibilidade**, **variação legítima**, **preferência estilística** e **artefato de síntese**. Para referência humana gravada, usar locutores consentidos ou material licenciado; estudos e transcrições orientam a meta, mas não autorizam redistribuir gravações nem imitar uma pessoa.

## Prioridades e desenho do corpus

1. **P1, compreensão transversal:** sílaba engolida, tônica trocada, vogal que muda o reconhecimento, final de palavra ilegível. Primeiro testar casos na Santa aprovada, em frases curtas e corridas. Controles já existentes: *chegou/chego*, *ligada à/vai à*, *expectativa/expectante*, *porque/por que*.
2. **P2, marcas regionais contextualizadas:** começar por /S/ e /R/ em coda, mantendo a mesma voz e registrando a consoante seguinte, posição e registro. Estímulos: *pasta*, *desde*, *as aulas*, *porta*, *carta* e *falar agora*. Contraste não é prova de defeito.
3. **P3, acabamento:** ligações, pausas, ritmo e pergunta. Investigar prosódia e pós-processamento apenas depois de confirmar que a forma fonética da palavra não é a origem do problema. Não mexer no timbre para compensar articulação.

Começar com 6 a 8 casos curtos, cobrindo os três recortes. Para cada alvo: palavra isolada, frase curta, frase corrida, contexto em que o padrão não se aplica e, quando possível, exemplo inédito de validação. Não treinar ou calibrar no mesmo conjunto usado para aprovar a regra.

## Protocolo de teste e parecer

Aplicar a [auditoria de configuração e áudio](auditoria-audio.md) antes de rotular qualquer arquivo; histórico e novas amostras têm controles separados.

- Fixar voz/modelo, commit, navegador e controles aprovados (velocidade, pitch, entonação, estilo, pausas e ganho). Na rodada regional, variar só o sotaque; numa hipótese de dicção, variar só o alvo. Anotar perfil, frase, IPA esperado quando pertinente, trecho observado, variáveis, versão e checksum do WAV.
- Inspecionar três níveis: texto e fonemas produzidos; sinal (cortes, duração, energia/picos, F0 e pausas quando pertinentes); escuta da palavra em contexto. Formantes, espectrograma e ASR podem subsidiar, mas não provam naturalidade ou validade regional. Não dizer que foi escutado se só houve medição ou leitura dos fonemas.
- A primeira escuta é cega quanto à hipótese. Pedir que a pessoa escreva o que ouviu, depois avalie clareza, adequação ao recorte e preservação da Santa. Randomizar ou alternar a ordem, manter velocidade/volume iguais e registrar melhor/igual/pior. Quando possível, incluir mais de um ouvinte familiarizado com RJ e SP.
- Etiquetar: **não confirmado**, **variante válida**, **defeito reproduzido**, **prévia aprovada**, **corrigido e revalidado**. Um alvo só vira mudança de regra após melhora audível e aprovação humana, sem piora dos controles e sem mudança indesejada nos outros recortes.

## Controle de significado

Consulte o [protocolo contextual](diccao-contextual.md). A aprovação de uma realização não autoriza usar a mesma vogal para todos os sentidos escritos da mesma forma.

## Áudios antes da mudança em regra

| Tipo de amostra | Como é produzida | O que permite decidir |
|---|---|---|
| Santa original | Motor e perfil aprovados, sem hipótese nova. | O que a voz já faz e se há um desvio reproduzível. |
| Três leituras atuais | Mesma Santa, mesmo texto, alternando o ajuste regional já existente. | O que o app hoje marca como padrão/RJ/SP; não atesta a validade linguística dos três. |
| Referência de alvo | Descrição fonética e, se autorizado/licenciado, exemplo humano do recorte. | Qual realização se quer preservar ou testar, sem confundir referência com a Santa. |
| Prévia candidata | Em bancada, dicionário de ensaio ou ajuste temporário de um item. Se não for possível reproduzir fielmente, entregar o alvo como referência, não como promessa de resultado. | Você ouve a alternativa antes de autorizar mudança no código da dicção. |

Entregar WAVs curtos, sem texto privado, por anexo privado no chat. Para lotes, incluir manifesto com os IDs e arquivos separados por recorte; não colocar WAVs no GitHub nem no Worker. Confirmar integridade de cada arquivo e identificar explicitamente se é original, variação atual, referência ou candidata. Se o motor ou o navegador de teste não renderizar, registrar a limitação sem substituir pela voz de outro sintetizador e chamá-la de Santa.

## Referências fonéticas

- [UFRJ, Diadorim: variação da coda /r/ na fala do Rio](https://revistas.ufrj.br/index.php/diadorim/article/view/18330).
- [Revista do GEL: tepe e retroflexo no português paulistano](https://revistas.gel.org.br/rg/article/view/39).
- [Cadernos de Linguística: estudo de /S/ pós-vocálico e variação por estilo](https://cadernos.abralin.org/index.php/cadernos/article/view/621).

Estes estudos descrevem variação. A seleção de um recorte editorial aplicável ao Leitor Voz continua sendo uma decisão de produto, apoiada por dados, não uma norma universal.
