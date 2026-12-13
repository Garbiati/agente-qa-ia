# Agente de QA com IA · v0.1.1 beta

Veja um navegador executar sete critérios de aceite num chat de demonstração. Ele registra o que passou, o que falhou e as evidências de cada etapa. Não precisa de conta, chave de IA nem serviço pago para rodar a demo. O aceite final continua humano.

## 1. Baixe sem conta, sem Git

1. [Baixe o ZIP da v0.1.1](https://github.com/Garbiati/agente-qa-ia/releases/download/v0.1.1/agente-qa-ia-v0.1.1-beta.zip) diretamente. A [página da release](https://github.com/Garbiati/agente-qa-ia/releases/tag/v0.1.1) também lista o ZIP, o PDF e o prompt. O download é público: não precisa entrar no GitHub. Extraia o ZIP.
2. Tenha [Node.js 22 ou superior](https://nodejs.org/) instalado. Para conferir, abra Terminal (Mac/Linux) ou PowerShell (Windows) e digite `node --version`.
3. Digite `cd` seguido de um espaço, arraste a pasta extraída **agente-qa-ia** para o Terminal e aperte Enter. Se arrastar não funcionar, use `cd "caminho-da-pasta"`. A pasta certa é a que contém o arquivo `package.json`.
4. Rode uma linha de cada vez. A primeira instalação do navegador precisa de internet.

```sh
npm ci
npx playwright-core install chromium
npm test
```

**Prefere Git?** Também não precisa de conta para clonar o repositório público. Troque os passos 1 e 3 por estes comandos, depois rode os comandos acima:

```sh
git clone --branch v0.1.1 https://github.com/Garbiati/agente-qa-ia.git
cd agente-qa-ia
```

## 2. Escolha como assistir ou rodar rápido

| Comando | O que acontece |
|---|---|
| `npm test` | **Normal, padrão.** Abre o navegador, alterna entre as sessões usadas e pausa entre os resultados para você conseguir acompanhar. |
| `npm run test:fast` | **Fast.** Roda os mesmos testes sem as pausas de apresentação, em segundo plano. |
| `npm test -- --headless` | Ritmo Normal, mas sem janela. Útil onde não há sessão gráfica. |

Os dois modos fazem as mesmas verificações e geram as mesmas evidências por critério. O modo Fast não elimina as esperas necessárias para confirmar o resultado. As janelas de teste são descartáveis e fecham no fim.

## 3. Confira o resultado

No Terminal, procure **QA01 a QA07**. O relatório da sua execução e as capturas reais ficam em `exemplos/relatorio-demo/`. Senhas e convites são mascarados nas imagens. Se uma etapa falhar, o resultado não vira aprovação e as etapas dependentes ficam como Não executado. O relatório identifica modo, navegador e horário.

Pra brincar com o chat manualmente, rode `npm start` e abra [127.0.0.1:4317](http://127.0.0.1:4317). As contas são fictícias e estão no [roteiro da demo](projeto-demo/README.md). O servidor é só local; o histórico dura enquanto ele estiver rodando.

Se o navegador não instalar, confira a conexão e retente o comando de instalação. Em Linux enxuto, pode ser necessário instalar as bibliotecas de sistema do Chromium. Se você já tem um Chromium compatível, pode indicar o executável pela variável `CHROMIUM_BIN`.

## 4. Peça ajuda a um agente

Você pode enviar o link deste README, anexar o [guia em PDF](guia/guia-agente-qa-ia.pdf) ou baixar o [prompt para copiar](PROMPT-PRIMEIRO-TESTE.md). A instrução e os passos no PDF são os mesmos deste README. O agente pode dar os comandos ou ajudar a executá-los se tiver acesso ao seu Terminal. Se não tiver, pede que **você** rode e ajuda a ler o resultado. Um link ou PDF não concede acesso ao computador.

> Leia o guia do Agente de QA com IA e me ajude a fazer o primeiro teste no meu computador. Prefira o ZIP público, sem conta e sem Git. Mostre um passo por vez, confirme meu sistema operacional e explique o que devo ver. Quero assistir no modo Normal primeiro. Só diga que passou depois de ver a saída real do teste.

## Escopo e próximas melhorias

O executor deste beta roda os critérios fixos da demo, não qualquer site. A IA pode ajudar a adaptar critérios, mas não aprova sem prova. Teste só local ou homologação autorizada com contas sintéticas; nunca em produção. Não publique senhas, convites ou dados privados.

No roadmap: critérios reaproveitáveis; cenários independentes e investigação de falhas inspirada no [Playwright](https://github.com/microsoft/playwright); reaproveitar passos estáveis e usar IA só para ajudar a entender mudanças de tela, como no [Stagehand](https://github.com/browserbase/stagehand); e sugerir lacunas de aceite com orçamento de passos e tempo, como referência no [Browser Use](https://github.com/browser-use/browser-use). Não são recursos do beta atual. Contribuições com critério observável e prova reproduzível são bem-vindas.
