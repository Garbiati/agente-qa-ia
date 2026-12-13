# Revisão do pacote antes de publicar

- **Demo:** `npm start` iniciou e serviu a página local após instalar as dependências.
- **Instalação:** em diretório limpo, `npm ci` seguido de `npm test` passou com Chromium disponível; o servidor de teste subiu e encerrou sozinho. Nesta máquina, o download do Chromium pelo CDN do Playwright foi bloqueado, então a validação usou um Chromium já provisionado via `CHROMIUM_BIN`. Não medimos a instalação completa do navegador nem prometemos cinco minutos.
- **Critérios:** [7/7 com capturas reais](exemplos/relatorio-demo/README.md), horários UTC, hashes e versão do Chromium. Senhas diferentes, reuso de convite e login incorreto deram os bloqueios esperados.
- **Controle de falha:** [mensagem esperada alterada numa cópia descartável](exemplos/controle-negativo/README.md). O runner marcou Falhou, capturou a tela, deixou dependências como Não executado e encerrou com código 1.
- **Privacidade:** evidências feitas exclusivamente no demo loopback, com perfis descartáveis e contas fictícias. Campos de senha e de convite cobertos por máscara; sem traces, perfis de navegador, URL real de homologação, credenciais operacionais ou arquivos de ambiente no pacote. O nome do mantenedor aparece apenas como atribuição da licença.
- **Guia:** PDF de duas páginas gerado e conferido, incluindo as trilhas para ambientes com ou sem navegador.
- **Limites:** validado em Chromium/Linux neste ambiente; não em Windows, Safari ou projetos de terceiros. A compreensão por um iniciante não foi medida com outra pessoa. Nada publicado.
