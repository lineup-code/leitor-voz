# Leitor Voz — instruções de trabalho

## Escopo e autorizações
- O ciclo atual melhora a dicção pt-BR da voz local Santa (`kokoro-santa`). Preserve timbre, prosódia aprovada, regras já aceitas e outras vozes.
- Agentes podem gerar em lote, ouvir quando houver recurso de análise de áudio, medir e comparar WAVs sintéticos autorizados pela nova [matriz de dicção](docs/santa/plano-diccao.md), somente em ambiente isolado de desenvolvimento. Não inserir agentes, serviços de voz remotos ou LLMs no fluxo de leitura da Santa. Não testar com textos privados ou gravações não autorizadas.
- O teste pode comparar qualquer conjunto de amostras; os painéis A/B não são requisito. Agentes emitem um parecer técnico. Aceite da pronúncia, aprovação para alterar regras e autorização de deploy são humanos.
- Trabalhe em branch de revisão. Sem push direto à main, merge, deploy, chaves, acesso administrativo ou alteração de configurações de serviços sem autorização específica.
- Não guardar WAVs, textos privados ou credenciais no GitHub ou em logs. Entregar só as amostras sintéticas autorizadas em anexo privado, com manifesto. Não usar APIs externas de síntese nem dados pessoais para os testes.

## Como trabalhar
1. Leia [o protocolo](docs/santa/protocolo.md) e abra uma ficha do backlog; fixe commit-base, alvo, controles, arquivos e critérios de aceite.
2. Antes de entregar WAV, siga o [protocolo de rastreabilidade](docs/santa/auditoria-audio.md): use a referência limpa, compare o pedido efetivo de síntese e confira o contraste observado. Não infira a configuração pelo nome do arquivo.
3. Para homógrafos, nunca aprovar substituição global. Exija exemplos para cada sentido, um caso ambíguo, controle de preferência pessoal e a matriz padrão/RJ/SP, conforme o [protocolo contextual](docs/santa/diccao-contextual.md).
4. Procure a regra vigente e seus testes antes de propor outra. Para palavra isolada, considere o dicionário da persona primeiro. Para padrão confirmado, use regra contextual com casos positivos e negativos e restrinja a Santa quando pertinente.
5. Use Node 22 conforme `.node-version`, `npm ci` e `npm run build`. Rode também `npm run build:santa` para a prévia local. Para a escuta online, use a prévia da branch/PR do Worker existente `leitor-voz`, com a rota `/laboratorio?modo=santa`. Valide essa prévia antes de mesclar, e só publique após escuta e autorização humanas. Não crie outro Worker, não use chaves e não altere as rotas ou os provedores do leitor principal.
6. Entregue diff pequeno, testes executados, limites da validação e instruções de A/B; não marque um item de dicção como aceito sem resultado humano escrito.

## Entregas e papéis
- Coordenação: escopo, estado, decisões e autorização de cada etapa.
- Codex, quando acionado: uma família de alteração por tarefa, testes e diff revisável; sem credenciais de publicação.
- Work, quando útil: organizar casos, referências e evidências do piloto; analisar áudio sintético autorizado quando a ferramenta suportar, sem acesso a produção ou dados privados.
- Revisão humana: decide sobre escuta, promoção para homologação e publicação.
