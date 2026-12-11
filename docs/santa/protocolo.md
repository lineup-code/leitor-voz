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

## Homologação no navegador, sem alterar o leitor principal

1. Localmente: `npm ci`, `npm run build:santa`, `npm run preview:santa`. O build local gera `dist-santa/`; o leitor está em `/` e o laboratório em `/laboratorio.html`.
2. Online: abra um PR a partir de uma branch de revisão. Use o link da **prévia do PR** pelo Workers Builds do Worker existente `leitor-voz` (`npm run build` e `npx wrangler preview`). Confirme que o link serve o commit do PR, não a versão de produção. Não crie outro Worker, não altere credenciais e não publique áudios de teste.
3. Abra **Laboratório de voz → Testar a Santa**, ou `/laboratorio?modo=santa`. Sem o parâmetro, o laboratório completo continua igual. O modo guarda texto, tema e ajustes separadamente; os arquivos do modelo podem ser reutilizados do cache. A API do leitor principal não muda, mas este modo não a usa.
4. Aceite técnico: verificar em Edge e Chrome no Windows o HTTPS, os cabeçalhos COOP/COEP, a carga de WASM/modelo e a exportação de WAV. Registrar commit, primeira carga e cache; confirmar na aba Rede que não há chamadas de análise ou síntese remota. Downloads do modelo não são chamadas de síntese.
5. Na bancada, os agentes podem gerar e analisar áudios sintéticos com o motor local. Na leitura da Santa não há agentes. Após a escuta aprovada, a verificação técnica da prévia e a autorização de integração, mescle o PR em `main`; o Worker publica com `npm run build` e `npx wrangler deploy`. Verifique a versão ativa. O link público da prévia não é privado: use apenas frases sintéticas.

## Rastreabilidade de áudio

Use o [protocolo de auditoria de áudio](auditoria-audio.md) em gravações novas e regravações. A referência do laboratório não é um atestado de que uma persona customizada no leitor tem os mesmos parâmetros.

## Controle de significado

Consulte o [protocolo contextual](diccao-contextual.md). A aprovação de uma realização não autoriza usar a mesma vogal para todos os sentidos escritos da mesma forma.

## Ponto de partida

Referência original: `1ac3ce111466ca1d53fc7189c190667887da219e`. A v2.4 implementa na branch de revisão os contrastes contextuais que passaram pela escuta. A voz padrão, o modelo, os provedores, a produção e o CI externo não foram alterados. Ajustes novos dependem de caso confirmado e prévia aprovada. O leitor e o laboratório de homologação têm persistência própria; em um perfil novo, ambos os painéis começam na Santa aprovada.
