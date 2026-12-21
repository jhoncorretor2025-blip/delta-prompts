## Site Delta Prompts V2.20 — versão visível e metadados sociais
- Corrige todos os indicadores públicos da versão global na home para V2.20, incluindo selo do topo, rodapé, metadado de versão e cache do menu.
- Completa e padroniza Open Graph/Twitter na Biblioteca, Novidades e Cadastro; confere e padroniza também Home, Ajuda e Central Gemini com URLs canônicas e imagem HTTPS.

## Site Delta Prompts V2.19 — copiar, menu desktop e metadados sociais
- Adiciona botões de cópia com feedback na Central Gemini, Ajuda, Novidades e prévia do Cadastro; preserva os botões já existentes nas páginas de categorias e na Biblioteca.
- Amplia o menu lateral para 280 px em desktops acima de 1200 px, sem alterar os breakpoints de tablet e mobile.
- Adiciona metadados Open Graph e Twitter às páginas de Ajuda, Biblioteca, Novidades, Cadastro e Central Gemini, incluindo título, descrição e imagem HTTPS.

# Changelog — Delta Prompts

## Canivete Financeiro v8.75 — versão e estados de cálculo confiáveis
- Atualiza a versão geral para v8.75 e mantém o selo visível no topo sincronizado com a versão do aplicativo.
- O resumo de backup deixa de ocultar falhas de leitura: informa quando não foi possível ler os dados e quando ainda não há dados salvos, sem alterar nem remover chaves existentes.
- Mantém a sugestão de água com mensagens explícitas quando falta peso válido no perfil ou ocorre erro de leitura/aplicação, evitando deixar o texto inicial de cálculo sem explicação.

## Canivete Financeiro v8.74 — Exportação e resumo confiáveis
- Protege CSV contra fórmulas, trata aspas e quebras de linha, exporta valores em padrão brasileiro e importa os campos e valores sem perder milhar e centavos.
- Unifica resumo TXT/PDF/compartilhável com `calc()`, inclui patrimônio, dívidas, metas, data e versão; nomes dos arquivos recebem data local.
- Valida formato, versão, tipos e contagem de chaves do backup antes da prévia e confirmação; arquivo inválido não sobrescreve dados. Exibe a data do último backup exportado.
- Em falha de clipboard, abre caixa com texto selecionável; não informa cópia falsa.
- PDF em preto e branco, com cabeçalho de versão, paginação e nomes de despesas com quebra de linha; impressão oculta controles e menus.

## Canivete Financeiro v8.73 — Robustez de dados e segurança honesta
- Centraliza leitura JSON do armazenamento com validação de tipo e preservação da chave original corrompida em cópia de backup quando possível.
- Padroniza avisos claros de falha ao salvar, mantém os dados em memória e não exibe indicador de sucesso quando a gravação principal falha.
- Corrige gravações auxiliares de PIN, senhas, contatos, listas e configurações para informar falhas; PIN é gravado em conjunto com tentativa de reversão.
- Reforça escape de conteúdo dinâmico e remove senha literal de manipulador inline de cópia.
- Explica que PIN e senhas são proteções locais simples; confirmações destrutivas informam o escopo, irreversibilidade e oferecem backup antes.

## Canivete Financeiro v8.72 — Refinamento visual e estados
- Corrige superfícies e textos do modo escuro em cartões, campos, seletores, modais, tabelas, gráficos e textos secundários; o tema claro permanece padrão até escolha explícita no botão.
- Identifica despesas pagas, vencidas, em dia e valores negativos também por texto/sinal; explicita dívidas quitadas e itens comprados, mantendo totais principais em moeda brasileira com duas casas.
- Explica listas vazias de despesas, metas, dívidas e histórico com atalhos para adicionar; gráficos sem dados exibem orientação em vez de barras vazias.
- Reforça foco visível, evita duplo acionamento em ações de gravação e respeita redução de movimento.
- Melhora quebra de nomes e valores importantes e alinha selos de contagem e versão do Canivete.

## Canivete Financeiro v8.71 — Ajustes mobile
- Eleva textos de leitura abaixo de 12px, melhora o contraste secundário e ajusta valores para telas estreitas.
- Associa rótulos aos campos dinâmicos de metas e dívidas, reforça nomes acessíveis e teclados numéricos/decimais nos formulários financeiros.
- Amplia alvos de toque, respeita safe-area e reposiciona ações fixas para não cobrir o conteúdo ou os botões de salvar.
- Contém tabelas, listas e gráficos largos em seus próprios blocos, sem ampliar a largura da página.
- Adiciona meta description honesta, viewport-fit=cover e margens de rolagem para campos focados com teclado aberto.


## Canivete Financeiro v8.70 — Cálculos conferidos
- Corrige valores CSV no padrão brasileiro, preserva negativos e exibe prévia com total antes da importação.
- Evita perda de foco nos campos numéricos das metas; salva a cada tecla e atualiza ao concluir a edição.
- Protege diagnósticos, metas e projeções contra renda, meta ou prazo zerados, evitando percentuais e divisões inválidas.
- Arredonda totais financeiros para centavos e soma despesas, benefícios e dívidas em unidades inteiras de centavos.
- Confere vencimentos e parcelas: vencimentos são armazenados como dia do mês (1–31), sem construir datas com transbordamento; a virada do mês avança apenas o contador de parcelas, sem gerar datas automáticas.


## V2.05 — Teste de integração do Canivete alinhado
- Atualiza as versões esperadas pelo CI do Canivete para os valores que já estão presentes nos dois arquivos atuais (8.69 e 8.22), eliminando falha falsa de validação.


## V2.04 — Ajuste final da auditoria de cache
- Faz a auditoria conferir o mesmo cache-busting do carregador tanto na home quanto no Service Worker.
- Simplifica a validação da versão para evitar falso negativo da expressão regular.


## V2.03 — Auditoria automatizada sincronizada
- Atualiza a auditoria de UX para validar a versão atual declarada e o cache-busting real do carregador, sem exigir identificadores antigos.


## V2.02 — Correção na validação de chaves de backup
- Corrige a expressão de validação de nomes de chaves para aceitar letras, números e separadores permitidos durante a restauração.
- Mantém os limites de tamanho, namespace permitido e bloqueio de credenciais da V2.01.


## V2.01 — Acessibilidade, restauração segura e cache
- Unifica a versão visível da home, carregador do menu e Service Worker.
- Adiciona preferências globais de tamanho do texto, alto contraste e redução de movimento, salvas localmente.
- Reforça a restauração de backups com limite de tamanho, validação de formato/chaves/conteúdo e reversão em caso de falha.
- Atualiza o cache offline para garantir a instalação dos arquivos atuais.


## V1.98 — QA, consistência de versão e links
- Sincroniza a versão visível da home, o menu-loader.js e o sw.js.
- Atualiza o cache-busting do menu-loader e a versão do cache do service worker.
- Corrige o auditor de caminhos para não tratar atributos data-action nem strings de HTML gerado por JavaScript como links estáticos.
- Corrige a imagem ausente na página folder-33-anos.html com uma ilustração SVG local incorporada, sem depender de um arquivo inexistente ou serviço externo.
- Adiciona verificação automática de sintaxe e preservação dos prompts existentes no GitHub Actions.
- Registra o plano de QA e as limitações dos testes que exigem navegador real.

### Escopo desta versão
Esta versão prioriza consistência de versão, integridade de links estáticos e repetibilidade das verificações. Não representa certificação manual de todos os fluxos interativos do site.


## V1.99 — Continuação da navegação na página inicial
- Corrige a função de retomada para atualizar os dois cards de “Continuar de onde parei”, incluindo o atalho da área de descoberta.
- Mantém os cards ocultos quando não há uma última página válida salva e preserva a navegação existente.
- Sincroniza a versão da home, do menu-loader e do service worker; atualiza a invalidação de cache.
- Amplia a auditoria automática da home para verificar a ligação entre os dois cards e a função de retomada.
- Limitação: a validação estática e a execução dos workflows não substituem testes manuais em navegador real.

## Sites & Landing Pages V1.91 — Correção da skill Auditor Sênior
- Corrige o separador JavaScript da nova entrada, que estava impedindo a execução do script da página.
- Move a skill Auditor Sênior para o final da lista, preservando a posição/ID dos prompts existentes.
- Atualiza as seis referências de versão da página de Sites de V1.90 para V1.91.
