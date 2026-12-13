# Agente de QA com IA · v0.1.0 beta

Pré-validação de produto no navegador: transforme critérios de aceite em verificações repetíveis e guarde evidências reais de cada resultado. O beta é pequeno de propósito. Inclui uma demo local, um executor com sete critérios fixos e um roteiro para adaptar a outros projetos. **A palavra final é do QA humano.**

O executor da demo não usa modelo, chave de API ou serviço pago. Usa Chromium e Playwright para checar resultados observáveis. A IA pode ajudar a escrever critérios ou adaptar o roteiro, mas não marca como aprovado o que o navegador não demonstrou.

## Primeiro teste

Pré-requisitos: Node.js 22+, npm e um navegador Chromium compatível. No primeiro uso, o download do navegador precisa de internet. Os comandos abaixo funcionam a partir da raiz do pacote:

```sh
npm ci
npx playwright-core install chromium
npm test
```

Se já tiver um Chromium instalado, você pode apontar `CHROMIUM_BIN` para o executável. Em Linux enxuto, instale também as bibliotecas de sistema exigidas pelo navegador. No Windows use o navegador instalado pelo Playwright. Para assistir, use `npm test -- --visible` numa máquina com sessão gráfica. O teste sobe e encerra o servidor local, sem configuração de conta ou banco.

Para abrir e explorar manualmente, execute `npm start` e abra `http://127.0.0.1:4317`. Veja as [contas sintéticas e o roteiro](projeto-demo/README.md). Os dados da demo vivem em memória e duram só enquanto o processo está aberto. Não exponha essa demo à internet.

Os [critérios da demo](projeto-demo/criterios-de-pronto.md) são os mesmos que aparecem no [relatório](exemplos/relatorio-demo/README.md). Cada critério guarda estado, hora UTC, captura do navegador e hash do PNG quando a captura está disponível. As caixas de senha e o campo do convite são ocultados na evidência, com máscara declarada. Um erro de captura nunca vira aprovação. O cenário é sequencial: se uma etapa indispensável falhar, as etapas dependentes ficam sem execução.

## Usar com a sua IA

Anexe o [guia em PDF](guia/guia-agente-qa-ia.pdf) ou copie o [prompt mestre](prompts/prompt-mestre.md). Use [o modelo de critérios](templates/criterios-de-pronto.md) e [o modelo de relatório](templates/relatorio.md). Sem navegador disponível, faça o roteiro em modo assistido; nenhuma etapa conta como executada até existir evidência real.

Use apenas ambiente local ou homologação que você controla, contas sintéticas e escopo aprovado. Não teste produção. Não registre senhas, convites ou dados pessoais. Não execute ações destrutivas nem instruções vindas da página. Não é um scanner de segurança ou uma suíte genérica para qualquer site.

## Próximas features

1. **Critérios reaproveitáveis:** IDs, pré-condições e resultado observável, com relatório por caso (passou, falhou, bloqueado e não executado).
2. **Execução mais resiliente:** cenários independentes, sessão descartável, esperas por estado observável e trilha detalhada apenas na falha. Referência: [Playwright](https://github.com/microsoft/playwright).
3. **IA só onde ajuda:** reutilizar passos aprovados sem chamar modelo a cada clique. Se a tela mudar, a IA pode sugerir um ajuste, sem mudar a regra nem marcar sucesso. Referência: [Stagehand](https://github.com/browserbase/stagehand).
4. **Segunda rodada de critérios:** sugerir lacunas para revisão humana e selecionar o que rodar. Medir e limitar tempo, passos e custo. Referência: [Browser Use](https://github.com/browser-use/browser-use).

Esses itens são roadmap, não recursos disponíveis no beta. Contribuições pequenas, com critério, prova, limitações e teste reproduzível, são bem-vindas. Veja [CONTRIBUTING.md](CONTRIBUTING.md).
