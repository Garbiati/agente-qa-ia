# Evidência da demo

Demo sintético em loopback; pré-validação, não substitui o aceite humano.

Ambiente: http://127.0.0.1:45205 · Chromium 158.0.8127.0

| ID | Critério | Resultado | Horário UTC | Evidência |
|---|---|---|---|---|
| QA01 | Visitante não entra com senha errada | Passou | 2026-12-13T17:57:25.751Z | [Captura](QA01.png) |
| QA02 | Emissor entra e gera convite real | Passou | 2026-12-13T17:57:25.948Z | [Captura](QA02.png) |
| QA03 | Senhas divergentes não criam conta nem consomem convite | Passou | 2026-12-13T17:57:26.135Z | [Captura](QA03.png) |
| QA04 | Convite válido cria conta e abre sessão | Passou | 2026-12-13T17:57:26.278Z | [Captura](QA04.png) |
| QA05 | Mesmo convite não cria outra conta | Passou | 2026-12-13T17:57:26.460Z | [Captura](QA05.png) |
| QA06 | Duas sessões trocam mensagens pelo WebSocket | Passou | 2026-12-13T17:57:26.682Z | [Captura](QA06.png) |
| QA07 | Sair e entrar recupera uma ocorrência de cada mensagem | Passou | 2026-12-13T17:57:26.897Z | [Captura](QA07.png) |

Veja relatorio.json para horários e hashes.
