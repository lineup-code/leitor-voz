# Auditoria e rastreabilidade dos WAVs da Santa

## 1. Identidade e configuração efetiva

- A referência de bancada é `referenciaSantaLaboratorio()` em `src/lab/ajustes.ts`: Santa madura aprovada com defaults completos. Na homologação, selecionar **Referência aprovada** descarta resíduos da sessão (inclusive dicionário, nível de adaptação brasileira, marcações e filtros). Abrir o laboratório ainda pode restaurar uma sessão antiga para explorá-la; isso não a torna amostra de referência.
- A persona no leitor usa `ajustesDaPersona()` e pode recalcular idade, energia, ritmo, doador e outros controles. Rotular explicitamente a origem como **referência do laboratório** ou **persona do leitor**, e capturar a configuração que realmente chegou ao Web Worker. Não prometer equivalência entre as duas rotas.
- Na série regional, partir da mesma referência limpa para cada arquivo. O único parâmetro que pode variar é `sotaque`: `neutro` (padrão editorial), `carioca`, `paulistano`. Versões candidatas têm manifesto separado com a alteração autorizada e os controles que ficaram fixos. Qualquer variação não planejada invalida a série.

## 2. Três registros de evidência

1. **Antes de sintetizar:** testar as entradas fonéticas no motor e selecionar pelo menos um estímulo que distinga cada contraste a demonstrar. Manter também controles em que não se espera diferença.
2. **Durante:** registrar commit dos arquivos executados, motor/modelo e voz, navegador, texto exato, parâmetros efetivos da solicitação, contagem de chamadas de API e, se disponível, a trilha fonética retornada. Não confundir uma transcrição de entrada com um laudo da saída acústica.
3. **Depois:** guardar hash SHA-256, duração, canais, taxa de amostragem e validação de decodificação junto ao manifesto. Re-renderizar a mesma frase antes de atribuir uma divergência à configuração. Hash igual confirma igualdade digital naquela rodada; hash diferente só confirma diferença no arquivo. Mudança regional válida ou melhoria de dicção exigem escuta, ponto de articulação em contexto e revisão humana.

## 3. Casos de regressão atuais

| Caso | O que tem de ficar separado |
|---|---|
| A pasta ficou na porta desde cedo. As aulas começam agora. | É controle de repetição do lote histórico. Padrão e SP podem coincidir neste texto; não divulgar o par como contraste comprovado. |
| O bar da esquina fechou. | A entrada fonética atual distingue o R de `bar` no padrão e em SP. Usar esta frase como estímulo da rodada, não como regra abrangente do português paulistano. |
| Seleção da referência após alteração temporária | Dicionário, nível brasileiro e filtros não podem contaminar o WAV rotulado como aprovado. |

## 4. Isolamento e entrega

GitHub guarda código, frases sintéticas, protocolos e evidências textuais. Áudio vai apenas para anexo privado, com manifesto. Cloudflare hospeda a homologação estática; o renderizador offline usa o motor local e seus arquivos versionados, sem APIs de voz. A escuta e o aceite continuam sob controle humano. Nenhuma análise de áudio modifica automaticamente regras ou publica o projeto.

## 5. Registro da auditoria de 11/12/2026

Os três WAVs do lote anterior foram reproduzidos byte por byte, com o mesmo SHA-256 de cada arquivo anterior. A igualdade entre padrão e São Paulo na primeira frase é do recorte escolhido, não da voz ser outra ou de um ajuste ter sido perdido.

Os pedidos do navegador ao Web Worker foram capturados e comparados por igualdade estrutural com a referência limpa. Na série nova, só `sotaque` variou. A trilha enviada ao sintetizador registrou para **bar**: padrão `bˈar`, Rio `bˈaχ`, São Paulo `bˈaɾ`. São saídas internas desses perfis, não prescrições para todo falante. Os três WAVs novos são diferentes entre si, PCM de 16 bits, mono, 24 kHz, com 2,03 a 2,15 s, e decodificaram sem falha.

Ambiente: Chromium 158.0.8127.0; modelo e vozes dos pacotes versionados já usados pelo projeto (Kokoro por partes 1.0.0, vozes 1.2.1); zero chamadas a `/api`. Builds normal e de homologação aprovados no Node 22, 176 testes em cada. Estado: **configuração e decodificação verificadas; naturalidade e adequação regional pendentes de escuta humana**. Áudio e manifesto completo são entregues em privado, não neste repositório.
