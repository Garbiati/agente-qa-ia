# Evidência da demo

Demo sintético em loopback; pré-validação, não substitui o aceite humano.

Modo: normal · janela visível

Ambiente: http://127.0.0.1:52674 · Chromium 160.0.8195.19

| ID | Critério | Resultado | Horário UTC | Evidência |
|---|---|---|---|---|
| QA01 | Visitante não entra com senha errada | Passou | 2026-12-13T18:18:40.230Z | [Captura](QA01.png) |
| QA02 | Emissor entra e gera convite real | Passou | 2026-12-13T18:18:43.482Z | [Captura](QA02.png) |
| QA03 | Senhas divergentes não criam conta nem consomem convite | Passou | 2026-12-13T18:18:47.149Z | [Captura](QA03.png) |
| QA04 | Convite válido cria conta e abre sessão | Passou | 2026-12-13T18:18:50.396Z | [Captura](QA04.png) |
| QA05 | Mesmo convite não cria outra conta | Passou | 2026-12-13T18:18:54.047Z | [Captura](QA05.png) |
| QA06 | Duas sessões trocam mensagens pelo WebSocket | Passou | 2026-12-13T18:18:58.449Z | [Captura](QA06.png) |
| QA07 | Sair e entrar recupera uma ocorrência de cada mensagem | Passou | 2026-12-13T18:19:01.719Z | [Captura](QA07.png) |

Veja relatorio.json para horários e hashes.
