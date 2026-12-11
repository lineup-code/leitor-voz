# Protocolo da Santa | LV-TECH-01 v2.1

## Controle do ciclo

| Marco | Evidência | Responsável pela decisão |
|---|---|---|
| F0 · Base e ambiente | commit-base, verificações de tipos/testes/build e modo Santa sem API | coordenação |
| F1 · Inventário | corpus revisto e referência A registrada com a persona aprovada | coordenação + revisor humano |
| F2 · Correção candidata | desvio confirmado; diff com caso positivo, controle negativo e regressões verdes | coordenação |
| F3 · Escuta | A/B manual no Windows, registro do alvo, naturalidade e controles | revisor humano |
| F4 · Promoção | PR revisto, autorização explícita e versão anterior identificada | proprietário |

Não acionar agentes em paralelo sobre a mesma regra. Acionar Codex para uma alteração delimitada; usar Work somente para consolidar anotações ou documentação se houver ganho. Testes repetitivos rodam por script, sem modelos. Não criar gatilhos agênticos nem tarefas agendadas nesta fase.

### Ficha para cada tarefa

`ID · commit-base · hipótese · frases-alvo · controles · arquivos autorizados · comandos · evidência · status`.

Estados: **proposto → confirmado por escuta → em implementação → aguardando escuta → aceito / rejeitado**. Uma proposta de desvio não é um erro observado. Empate de A/B, regressão em controle, mudança de timbre ou sotaque indesejada impedem o aceite.

## Referência auditiva e corpus

- O [corpus inicial](corpus.v1.json) tem 24 frases sintéticas em três grupos: regressão, investigação e controle. Os casos de investigação são estímulos para escuta, não defeitos diagnosticados.
- No laboratório, escolha **Santa** nos dois lados e registre doador de entonação, sotaque, ritmo, energia, controles finos, navegador/versão e commit. Mantenha todos os ajustes iguais entre A e B. Guarde o WAV da referência A localmente ou use a versão-base fixada.
- O revisor humano gera e escuta A/B manualmente, alterna a ordem, repete o item-alvo e os controles e confirma no leitor. Devolva apenas anotações em texto com os IDs e o resultado (melhor/igual/pior), sem arquivos de áudio.
- O build não certifica dicção. Preserve o que já passa em `src/lab/pronuncia.test.ts` e `src/lab/regras.test.ts`; não altere um teste para acomodar uma regressão.

## Homologação no navegador, sem produção

1. Localmente: `npm ci`, `npm run build:santa`, `npm run preview:santa`. O build gera `dist-santa/`; o leitor está em `/` e o laboratório em `/laboratorio.html`.
2. Após aprovação separada, usar um Worker exclusivo **leitor-voz-homologacao**. Conectar somente este repositório no Workers Builds e selecionar **homologacao-santa** como branch de deploy desse Worker. Não reutilizar produção, chaves, domínio ou merges da main. Desligar builds de outras branches neste Worker se não forem necessários.
3. No Workers Builds desse ambiente: comando de build `npm run build:santa`; deploy `npx wrangler deploy --config wrangler.santa.jsonc`. A configuração de homologação é só Static Assets, sem script de API. A configuração normal permanece independente.
4. Aceite técnico em Edge e Chrome no Windows: abrir as duas páginas em HTTPS; verificar os cabeçalhos COOP/COEP e a carga de WASM/modelo; registrar commit, primeira carga e cache; confirmar na aba Rede que não há chamadas de análise/síntese remotas. Downloads binários do modelo não são chamadas de síntese. Se faltar isolamento ou o modelo não carregar, não aprovar a escuta.
5. **Somente o revisor humano** aciona síntese e reprodução. Sem publicação, a etapa que depende da URL online fica pendente. Links de homologação podem ser públicos; use somente frases sintéticas.

## Ponto de partida

Referência original: `1ac3ce111466ca1d53fc7189c190667887da219e`. Neste ciclo não se altera dicção, voz padrão de produção, modelo, provedores, nem Playwright/CI externo. O primeiro ajuste de dicção depende de um caso confirmado pela escuta.
