# Evidência da demo

Demo sintético em loopback; pré-validação, não substitui o aceite humano.

Ambiente: http://127.0.0.1:42429 · Chromium 158.0.8127.0

| ID | Critério | Resultado | Horário UTC | Evidência |
|---|---|---|---|---|
| QA01 | Visitante não entra com senha errada | Falhou | 2026-12-13T17:57:34.148Z | [Captura](QA01.png) |
| QA02 | Etapa dependente não executada | Não executado | 2026-12-13T17:57:34.148Z | — |
| QA03 | Etapa dependente não executada | Não executado | 2026-12-13T17:57:34.148Z | — |
| QA04 | Etapa dependente não executada | Não executado | 2026-12-13T17:57:34.148Z | — |
| QA05 | Etapa dependente não executada | Não executado | 2026-12-13T17:57:34.148Z | — |
| QA06 | Etapa dependente não executada | Não executado | 2026-12-13T17:57:34.148Z | — |
| QA07 | Etapa dependente não executada | Não executado | 2026-12-13T17:57:34.148Z | — |

Veja relatorio.json para horários e hashes.

Controle feito em uma cópia descartável da demo: a senha incorreta continuou sendo recusada, mas a mensagem visível deixou de ser “Usuário ou senha inválidos”. O executor apontou Falhou, fez a captura e saiu com código 1. O código do pacote não contém a alteração proposital.
