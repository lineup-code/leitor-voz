# Protocolo da Santa | LV-TECH-01 v2.4

## Controle do ciclo

| Marco | Evidência | Responsável pela decisão |
|---|---|---|
| F0 · Base e ambiente | commit-base, verificações de tipos/testes/build e modo Santa sem API | coordenação |
| F1 · Inventário | corpus revisto e referência A registrada com a persona aprovada | coordenação + revisor humano |
| F2 · Correção candidata | desvio confirmado; diff com caso positivo, controle negativo e regressões verdes | coordenação |
| F3 · Escuta | laudo técnico por variedade e escuta humana de amostras fora ou dentro do laboratório | revisor humano |
| F4 · Promoção | PR revisto, autorização explícita e versão anterior identificada | proprietário |

Não acionar agentes em paralelo sobre a mesma regra. Acionar Codex para uma alteração delimitada; usar Work somente para consolidar anotações ou documentação se houver ganho. Testes repetitivos rodam por script, sem modelos. Não criar gatilhos agênticos nem tarefas agendadas nesta fase.

### Ficha para cada tarefa

`ID · commit-base · hipótese · frases-alvo · controles · arquivos autorizados · comandos · evidência · status`.

Estados: **proposto → confirmado por escuta → em implementação → aguardando escuta → aceito / rejeitado**. Uma proposta de desvio não é um erro observado. Empate de A/B, regressão em controle, mudança de timbre ou sotaque indesejada impedem o aceite.

## Referência auditiva e corpus

- O [corpus inicial](corpus.v1.json) tem 24 frases sintéticas em três grupos: regressão, investigação e controle. Os casos de investigação são estímulos para escuta, não defeitos diagnosticados.
- No laboratório, escolha **Santa** nos dois lados e registre doador de entonação, sotaque, ritmo, energia, controles finos, navegador/versão e commit. Mantenha todos os ajustes iguais entre A e B. Guarde o WAV da referência A localmente ou use a versão-base fixada.
- A comparação é livre de interface: casos em lote ou painéis do laboratório. Agentes podem produzir e analisar WAVs sintéticos em bancada isolada, seguindo o [plano de dicção](plano-diccao.md). O revisor humano alterna a ordem e valida alvo, identidade e controles. A aprovação do candidato precisa vir antes da mudança em regra de produção.
- O build não certifica dicção. Preserve o que já passa em `src/lab/pronuncia.test.ts` e `src/lab/regras.test.ts`; não altere um teste para acomodar uma regressão.

## Homologação no navegador, sem produção

1. Localmente: `npm ci`, `npm run build:santa`, `npm run preview:santa`. O build gera `dist-santa/`; o leitor está em `/` e o laboratório em `/laboratorio.html`.
2. Após aprovação separada, usar um Worker exclusivo **leitor-voz-homologacao**. Conectar somente este repositório no Workers Builds e selecionar **homologacao-santa** como branch de deploy desse Worker. Não reutilizar produção, chaves, domínio ou merges da main. Desligar builds de outras branches neste Worker se não forem necessários.
3. No Workers Builds desse ambiente: comando de build `npm run build:santa`; deploy `npx wrangler deploy --config wrangler.santa.jsonc`. A configuração de homologação é só Static Assets, sem script de API. A configuração normal permanece independente.
4. Aceite técnico em Edge e Chrome no Windows: abrir as duas páginas em HTTPS; verificar os cabeçalhos COOP/COEP e a carga de WASM/modelo; registrar commit, primeira carga e cache; confirmar na aba Rede que não há chamadas de análise/síntese remotas. Downloads binários do modelo não são chamadas de síntese. Se faltar isolamento ou o modelo não carregar, não aprovar a escuta.
5. A geração normal da Santa continua local e sem agentes. Em bancada de desenvolvimento, agentes podem acionar o motor local para o piloto sintético; a audição e decisão final são humanas. Sem publicação, a validação da URL online fica pendente. Links de homologação podem ser públicos; use somente frases sintéticas.

## Rastreabilidade de áudio

Use o [protocolo de auditoria de áudio](auditoria-audio.md) em gravações novas e regravações. A referência do laboratório não é um atestado de que uma persona customizada no leitor tem os mesmos parâmetros.

## Controle de significado

Consulte o [protocolo contextual](diccao-contextual.md). A aprovação de uma realização não autoriza usar a mesma vogal para todos os sentidos escritos da mesma forma.

## Ponto de partida

Referência original: `1ac3ce111466ca1d53fc7189c190667887da219e`. A v2.4 implementa na branch de revisão os contrastes contextuais que passaram pela escuta. A voz padrão, o modelo, os provedores, a produção e o CI externo não foram alterados. Ajustes novos dependem de caso confirmado e prévia aprovada. O leitor e o laboratório de homologação têm persistência própria; em um perfil novo, ambos os painéis começam na Santa aprovada.
