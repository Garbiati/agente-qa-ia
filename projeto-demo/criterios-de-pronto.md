# Critérios aprovados para validar a demo

| ID | Passa se | Não deve acontecer |
|---|---|---|
| QA01 | Senha errada mantém visitante na tela Entrar e mostra erro genérico | Abrir uma sessão |
| QA02 | Emissor entra e gera um convite para a própria origem local | Navegar a um ambiente externo |
| QA03 | Confirmação diferente mantém formulário e o mesmo convite continua utilizável | Criar conta ou gastar o convite por divergência |
| QA04 | Convite válido cria a conta e abre a sessão do convidado | Voltar ao login ou abrir sessão do emissor |
| QA05 | Reutilizar o convite em terceira sessão não permite cadastro | Criar a segunda conta |
| QA06 | Duas sessões reais veem as mensagens de ida e volta pelo WebSocket | Uma direção ficar sem mensagem |
| QA07 | Após logout e novo login, as duas mensagens reaparecem uma vez cada | Duplicar mensagens ou perder histórico enquanto o servidor está aberto |

Nenhum teste atinge sistemas externos. O aplicativo usa somente dados sintéticos.
