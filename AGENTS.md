# Leitor Voz — instruções de trabalho

## Escopo e autorizações
- O ciclo atual melhora a dicção pt-BR da voz local Santa (`kokoro-santa`). Preserve timbre, prosódia aprovada, regras já aceitas e outras vozes.
- Agentes trabalham com código, frases sintéticas, fonemas, testes determinísticos e anotações escritas. Não gerar, tocar, ouvir, enviar ou receber áudio; não executar ações que iniciem a síntese. É permitido verificar build e páginas sem iniciar leitura.
- Escuta A/B, aceitação da dicção e autorização de deploy são humanas. Não confundir testes verdes com aprovação auditiva.
- Trabalhe em branch de revisão. Sem push direto à main, merge, deploy, chaves, acesso administrativo ou alteração de configurações de serviços sem autorização específica.
- Não guardar áudio, texto privado ou credenciais no GitHub, em logs ou em contexto de agentes. Não chamar APIs de IA/voz nem usar dados pessoais para os testes.

## Como trabalhar
1. Leia [o protocolo](docs/santa/protocolo.md) e abra uma ficha do backlog; fixe commit-base, alvo, controles, arquivos e critérios de aceite.
2. Procure a regra vigente e seus testes antes de propor outra. Para palavra isolada, considere o dicionário da persona primeiro. Para padrão confirmado, use regra contextual com casos positivos e negativos e restrinja a Santa quando pertinente.
3. Use Node 22 conforme `.node-version`, `npm ci` e `npm run build`. No modo de homologação, rode também `npm run build:santa`. Não use chaves.
4. Entregue diff pequeno, testes executados, limites da validação e instruções de A/B; não marque um item de dicção como aceito sem resultado humano escrito.

## Entregas e papéis
- Coordenação: escopo, estado, decisões e autorização de cada etapa.
- Codex, quando acionado: uma família de alteração por tarefa, testes e diff revisável; sem credenciais de publicação.
- Work, quando útil: organizar casos e notas escritas em lotes; não precisa acessar áudio, produção ou dados privados.
- Revisão humana: decide sobre escuta, promoção para homologação e publicação.
