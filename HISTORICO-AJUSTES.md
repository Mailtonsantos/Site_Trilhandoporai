# Histórico consolidado de ajustes

Consolidado inicialmente em 19/11/2026; atualizado em 20/11/2026 para reunir site, /links e painel. Os registros de “somente local” descrevem o estado de cada etapa; as publicações posteriores estão registradas abaixo. Inclui trabalho realizado nesta conversa e os pontos manuais identificados. O Git contém os detalhes exatos de cada versão.

## Publicação e organização

- Arquivos locais copiados para o repositório Site_Trilhandoporai sem sobrescrever os originais; primeiro envio com 158 arquivos.
- GitHub conectado ao Cloudflare Pages; domínio trilhandoporai.com ativado.
- Pasta oficial migrada para C:\App\Site\Trilhando por Aí\Site_Trilhandoporai; antiga cópia do repositório comparada (172 arquivos idênticos na ocasião) e enviada à Lixeira.

## Página inicial e navegação

- Bloco do Monte Roraima extraído da página inicial para Expedicao-Monte-Roraima.html.
- Prévia Nossas Expedições com cartões Roraima/Patagônia adaptada do modelo local.
- Entrada e zoom nos cartões em desktop; cantos reduzidos para 14px nos cartões e 10px nas imagens.
- Comentários identificando os blocos do index.html; preservação dos ajustes manuais do proprietário.
- Links Início corrigidos para index.html, inclusive nas subpastas blog/products.
- Menus, formulários, botões e outros textos traduzidos; trechos de preenchimento identificados como conteúdo em preparação.
- Redes sociais adicionadas à página inicial e Sobre nós; posição no início ajustada conforme preferência do proprietário.
- Menu da página inicial mantido visível na rolagem; bloco inicial ajustado à tela em desktop.
- Abertura/recarregamento da página inicial retorna ao primeiro bloco. Links internos funcionam durante a navegação, mas âncoras do endereço inicial são removidas ao carregar.

Arquivos principais: index.html, index.css (base), inicio-responsivo.css, inicio-navegacao.js, redes-sociais.css.

## Celular

- Galeria Onde já acampamos, cartões de expedições e fotos de Atividades esportivas em duas colunas.
- Fontes, espaços e botão de voltar ao topo reduzidos.
- Botões Nossa história/Contate-nos lado a lado, com larguras equivalentes.
- Ícones das quatro categorias menores e nomes sem partir palavras.
- Foto vertical da barraca/fogueira dimensionada a 100% da largura, mantendo proporção 717:1080 sem corte.
- Remoção dos atrasos de entrada em todas as páginas HTML; desktop mantém as animações.
- Redução do vazio acima do título; textos e ações aproximados do menu.

Arquivos: ajustes-celular.css, conteudo-celular.css, conteudo-celular.js, expedicoes.js.

## Expedições

- Roraima preserva o bloco original e os cartões do diário existentes.
- Patagônia criada com diário em preparação; proprietário acrescentou dois quadros Dia 00 e atualizou datas. As datas são preservadas no HTML atual.
- Centralização das linhas de cartões, inclusive a linha com dois quadros.
- Aviso Página em construção, vídeo e banner fornecidos via Drive incorporados como arquivos locais.
- Link do cartão da Patagônia corrigido para a página própria.

Arquivos: Expedicao-Monte-Roraima.html, Expedicao-Patagonia.html, expedicoes.css, expedicoes.js, patagonia.css, images/patagonia-banner.mp4, images/patagonia-banner.png, images/expedicao-patagonia.jpeg.

## Contato e WhatsApp

- Formulário inicial encaminha a trilhandoporai.of@gmail.com via FormSubmit.
- Assunto: [SITE Trilhando por Aí] Novo contato. Inclui campo Origem.
- Endereço substituído por Assunto; texto do bloco atualizado; campos com contraste corrigido.
- Formulário usa validação nativa, proteção de campo-armadilha e página contato-enviado.html. Ativação e recebimento confirmados pelo proprietário.
- WhatsApp provisório +55 83 98881-3958 adicionado ao início e Sobre nós.
- Mensagem do botão: Olá! Vim pelo site https://trilhandoporai.com e gostaria de saber mais sobre as aventuras e expedições.
- Nome com espaços e acento seguido de .com deixou de ser usado como URL, para evitar link incorreto Aí.com.
- Link de divulgação no Instagram foi preparado separadamente, identificando origem Instagram.
- Saudação de boas-vindas foi entregue como texto; a configuração dela é feita no WhatsApp Business e não equivale à mensagem preenchida do botão do site.

Arquivos: index.html, Sobre.html, contato-formulario.css, contato-enviado.html, redes-sociais.css. Os valores publicados pelo painel podem substituir os valores estáticos desses HTMLs.

## Nossa história e créditos

- Janela acionada por Nossa história: rolagem interna, foco, fechamento por X, clique externo e Esc.
- Transparência aumentada: fundo claro com opacidade .58 e desfoque 3px.
- Texto inicial provisório, preparado para substituição pelo proprietário.
- 34 referências Freepik removidas em 7 páginas HTML; lista de origem preservada para reunir créditos em Nossa equipe. Essa inclusão ainda está pendente.

Arquivos: nossa-historia.css, nossa-historia.js, index.html, configuracao/CREDITOS-PENDENTES.md.

## Painel privado e contador público

- Painel em /painel, autenticado por Cloudflare Access, restrito a trilhandoporai.of@gmail.com e One-time PIN.
- Dados D1: rascunho/publicado separados, revisões para evitar sobrescrever mudanças de outra janela.
- Parâmetros: nome, título inicial, título de cada página, logomarca, contato, WhatsApp/mensagem, Instagram/Facebook e redes adicionais, história, expedições e contador.
- Botões para adicionar/remover redes e expedições. Cartão novo permite link de destino opcional; não gera diário HTML.
- Salvar rascunho → Revisar e publicar. Publicação via painel grava D1, não GitHub.
- Contador no rodapé, ocultável pelo painel; estatísticas privadas de total, hoje em UTC e páginas mais acessadas.
- Sem visitantes únicos estimados: mede carregamentos registrados, incluindo recarregamentos, a partir da ativação.
- Proteção de backend valida assinatura JWT, emissor, audiência, expiração e e-mail; acesso direto por pages.dev também foi bloqueado em conferência.
- Functions compiladas com Wrangler; comportamento de autenticação, validação, persistência, publicação e renderização testado localmente.
- Em 18/11, proprietário confirmou painel e contador funcionando em produção.

Arquivos: functions/_lib/*, functions/painel/[[path]].js, functions/api/config.js, functions/api/views.js, functions/api/admin/[[action]].js, configuracoes-site.js, configuracoes-site.css, _routes.json, configuracao/schema.sql.

## Referência de versões publicadas

- 3bdc69f: publicação inicial.
- 10c2dac: expedições, português e contato.
- 96e0230: celular, redes sociais e navegação.
- dbc9f7f: WhatsApp, abertura inicial e atrasos no celular.
- 004f7ac: início compacto no celular.
- ab956bf: painel, contador, história e demais ajustes acumulados (versão histórica).
- dc8819d: primeira publicação de /links, com cinco quadros e largura manual preservada.
- ea5b4b0: controles de Links e fundo móvel no painel; versão atual e última publicação verificada em 20/11/2026.

Alterações posteriores pelo painel devem ser consultadas no D1; elas não aparecem nesse histórico de commits.

## 20/11/2026 — Página de links (somente local)

- Adicionados links.html e links.css, seguindo a estrutura estática existente. O endereço público previsto é /links, usando a resolução de HTML sem extensão do Cloudflare Pages.
- Identidade reaproveitada: logomarca, foto TP-01.jpg, fonte Beloved e tons do site. Layout responsivo, navegação por teclado e metadados de compartilhamento.
- Apenas dois destinos confirmados: https://www.youtube.com/@TrilhandoPorAi-Oficial e https://trilhandoporai.com. Ambos abrem na mesma aba.
- Reutilizado configuracoes-site.js para logomarca publicada e contador existente; sem alterações no painel, Functions, banco D1 ou rotas. Os links funcionam também sem JavaScript.
- Documentação e alterações locais anteriores preservadas. Sem commit, push ou publicação. Para prévia direta, abrir links.html; a rota /links será conferida no domínio apenas após publicação autorizada.
- Verificação local: página carregada em navegador, logomarca visível e destinos conferidos; tela estreita de 320 px sem transbordamento horizontal. git diff --check sem erros. Contador/D1 não testados no servidor estático local.

## 20/11/2026 — Identificação dos blocos da página de links

- Preservadas as inclusões manuais de Instagram, Facebook e WhatsApp feitas pelo proprietário em links.html.
- Comentários padronizados como BLOCO + nome em maiúsculas + separador, seguindo index.html: apresentação, links oficiais, YouTube, site, Instagram, Facebook, WhatsApp, rodapé e contador.
- Mantido o aviso do WhatsApp temporário. Conferência confirmou que apenas comentários foram alterados no HTML, sem mudanças em conteúdo, destinos, atributos ou visual. Sem publicação.

## 20/11/2026 — Subtítulos e ícones dos links

- Instagram, Facebook e WhatsApp receberam título em destaque e segunda linha descritiva, no padrão dos cartões YouTube e Site.
- Corrigidos os SVGs de Instagram e WhatsApp com fundo transparente e contorno na cor do texto, eliminando o preenchimento preto que ocultava os desenhos.
- Destinos dos links e comentários de identificação preservados. Alteração somente local, sem publicação.

## 20/11/2026 — Quadros de links mais compactos

- Reduzidos os espaços internos dos cartões e o intervalo entre eles (16 para 12 px), mantendo fontes, ícones e largura responsiva.
- Altura usual passou de aproximadamente 94 para 70 px (26% menor). Em telas estreitas, a altura continua automática para acomodar as quebras dos subtítulos.
- Conferidos 320, 390, 500 e 1440 px no navegador, sem rolagem horizontal. Alterações locais, sem publicação.

## 20/11/2026 — Largura dos quadros de links

- Largura máxima dos cartões reduzida de 560 para 420 px (25%), com centralização horizontal. Em telas menores, respeita 100% da área disponível para manter a leitura.
- Preservados textos, ícones, altura compacta e cabeçalho. Alteração local, sem publicação.

## 20/11/2026 — Tentativa de publicação de /links

- Preservado ajuste manual do proprietário: largura máxima de 21.25rem (340 px).
- Criado commit dc8819d com links.html e links.css. Documentação local anterior mantida fora desse commit.
- Envio ao GitHub bloqueado por falta de autenticação para escrita neste computador. origin/main permanece em ab956bf; publicação ainda não realizada.

## 20/11/2026 — Publicação confirmada de /links

- Proprietário realizou o push; confirmado origin/main no commit dc8819dfccd7b5bf751ea059cca106c409db1704.
- https://trilhandoporai.com/links abre a nova página com os cinco cartões e os ajustes manuais de largura.
- Conferência no navegador em viewport de 390 px: sem rolagem horizontal, logomarca carregada e contador público funcionando. Registro acrescentado localmente após publicação.

## 20/11/2026 — Links no painel (implementação local)

- Nova seção Links: largura máxima (240–560 px), altura mínima (56–160 px), edição de título/subtítulo/endereço/ícone, destaque, nova aba, visibilidade, inclusão, remoção e ordenação de até 30 quadros.
- Fundo móvel (até 760 px): imagem opcional por caminho/HTTPS, enquadramento horizontal e escurecimento, com prévia. Fundo do computador preservado.
- A logomarca de Identidade e páginas é compartilhada com /links e aplicada após publicação das configurações. Sem um campo duplicado de logomarca.
- Compatibilidade com D1 antigo: seção Links acrescentada somente à leitura quando ausente, preservando os demais parâmetros. Nenhum SQL de instalação/migração executado. Salvamento de abas antigas preserva a seção nova.
- Valores iniciais mantêm os cinco quadros e a largura manual de 340 px. Altura mínima inicial de 70 px; altura cresce para acomodar texto. HTML original continua como alternativa se a API falhar.
- Testes locais passaram para validação de URLs/limites, acesso anônimo bloqueado, dados antigos, rascunho separado de publicado, conflito de revisão e preservação em clientes antigos. Navegador: inclusão, ordenação, remoção, visibilidade, salvar/recarregar, publicação simulada, troca da logomarca e responsividade em 320, 390 e 1280 px.
- Testes usam dados em memória, sem acesso ao D1 de produção. Código ainda não publicado.
- Compilação das Cloudflare Pages Functions concluída com Wrangler 4.166.0, sem publicação.

## 20/11/2026 — Publicação dos controles de Links confirmada

- Push realizado pelo proprietário; origin/main confirmado em ea5b4b0ba91265aa531958ef8b4f3fdb5e4762e7.
- /links em produção carrega links-painel.js e aplica os parâmetros publicados: largura de 340 px, altura mínima de 70 px e enquadramento móvel inicial de 50%. Contador funcionando.
- /painel continua protegido pelo Cloudflare Access. A interface privada em produção não foi inspecionada nesta sessão por exigir login; interface e fluxo de edição foram testados localmente antes da publicação.

## 20/11/2026 — Consolidação da documentação compartilhada

- Consultado o chat “Site - Links - Trilhando por aí (GitHub)” e centralizada a continuidade no chat “Site - Trilhando por aí (GitHub)”, usando a mesma pasta oficial. Nenhum projeto ou serviço duplicado.
- HEAD, origin/main e main no GitHub conferidos em ea5b4b0ba91265aa531958ef8b4f3fdb5e4762e7. Preservadas as referências históricas a ab956bf e dc8819d e todas as etapas locais/publicadas anteriores.
- CONTINUIDADE.md atualizado com a versão atual, controles de Links e limites da conferência anterior de produção; README.md passou a incluir /links; ATIVACAO-PAINEL.md corrigido para indicar Links já publicado.
- AGENTS.md estabelece documentação única para site, links e painel e atualização após cada melhoria e publicação, com distinção entre trabalho local e publicação verificada.
- Consolidação apenas documental e local, sem commit, push, deploy ou alterações no D1. Documentos pendentes de envio: AGENTS.md, README.md, CONTINUIDADE.md, HISTORICO-AJUSTES.md, configuracao/ATIVACAO-PAINEL.md e configuracao/CREDITOS-PENDENTES.md (este último preservado sem edição).

## 20/11/2026 — Envio da documentação autorizado

- Proprietário autorizou publicar a consolidação no GitHub e no Cloudflare pelo fluxo existente da branch main.
- Preparados os seis documentos compartilhados; ajustes de espaços finais apenas em README.md e CREDITOS-PENDENTES.md. Nenhum código funcional ou dado do D1 alterado.
- Este registro antecede o envio: confirmação do commit remoto e do deploy deve ser feita após o push, sem tratar autorização como publicação concluída.

## 20/11/2026 — Publicação da documentação confirmada (b1ecbd3)

- Push realizado pelo proprietário; main no GitHub confirmada em b1ecbd3d414d6d2804609983203727ceccb7c96f. Os seis documentos consolidados foram enviados.
- Verificação Cloudflare Pages do commit: completed/success. CONTINUIDADE.md no domínio comparado e idêntico ao conteúdo enviado.
- Página inicial e /links responderam HTTP 200; /links mantém links-painel.js. /painel redirecionou para login do Cloudflare Access. Nenhuma sessão privada ou configuração D1 foi alterada.
- Confirmação registrada após a publicação em CONTINUIDADE.md e HISTORICO-AJUSTES.md; em seguida, o proprietário solicitou incluir esses registros no Git. O resultado de cada envio pode ser conferido no histórico remoto e nas verificações do Cloudflare Pages, sem exigir um novo commit apenas para registrar o próprio envio.

## 18/12/2026 — Migração do aplicativo de despesas

- Acesso GitHub autorizado pelo proprietário; repositórios da conta conferidos, sem aplicativo de despesas separado.
- Aplicativo importado do ChatGPT Sites versão 17 (commit 8a7b51978d8a7dc94ef60afce6ac1305de3e2baa) para `despesas/`, versão 18, no projeto existente. Destino: https://trilhandoporai.com/despesas/.
- Mantidos cadastro, edição, status Comprado/Reservar/Reservado, IndexedDB, backup, histórico, conversão e sincronização via Apps Script. Nenhum dado de usuário, perfil, conexão ou chave incluído no Git.
- URLs e manifesto relativos à subpasta; service worker limitado a /despesas/ e cache com prefixo próprio, preservando site, painel, contador, Functions e D1.
- Verificação de sintaxe e referências dos arquivos estáticos concluída. Publicação autorizada nesta conversa via main → Cloudflare Pages; conferir resultado do deploy e domínio após envio. Sincronização real depende da conexão do usuário e não foi testada com sua planilha.
- Migração de dados requer exportação no endereço antigo e importação no novo; perfil e conexão devem ser configurados novamente. Endereço antigo mantido como origem do backup; não há redirecionamento automático.


### Publicação conferida em 18/12/2026

Commit funcional `127c13434588992dc22b6d0d316ee30b66215855` enviado à main. A verificação Cloudflare Pages terminou em completed/success (Deployed successfully). No navegador, https://trilhandoporai.com/despesas/ abriu a versão 18, a consulta de lançamentos funcionou e apareceu “Pronto para abrir offline”. Sincronização com a planilha não executada por depender das configurações do aparelho. Registros antigos e serviço anterior preservados.

## 21/12/2026 — Diagnóstico de sincronização em /despesas (v19)

- Proprietário relatou consulta sem confirmação e 13 pendências / 1 sincronizado. O acesso público ao doGet foi confirmado em 18/12, mas não comprova processamento dos POSTs de leitura/gravação. Causa remanescente ainda não confirmada.
- Adicionado Testar conexão em Conectar à planilha: duas consultas autenticadas (capabilities e list), sem gravação, importação, revisão, conversão ou alteração da fila. Usa os campos visíveis; não grava a conexão automaticamente.
- Falhas mantêm a mensagem original do receptor. Eliminado aviso enganoso que atribuía qualquer falha de capabilities à versão do Apps Script. Timeout identifica teste, consulta ou envio e mostra a origem real do aplicativo para conferir APP_ORIGIN.
- Resumo informa nome do primeiro lançamento que interrompeu a fila e seu erro, mantendo o mesmo ID e todos os dados locais. Não pula conflitos nem marca sucesso sem confirmação.
- Cache atualizado para v19. Origem Google, nonce e token continuam obrigatórios; nenhuma chave ou dado real incluído no Git. Não alterados Apps Script, D1, painel ou contador.
- Testes com receptor simulado: diagnóstico somente leitura, falha offline, chave inválida propagada, fila preservada após erro e motivo associado ao registro. Sintaxe JavaScript validada. Implantação pelo fluxo GitHub → Cloudflare; registrar resultado remoto após envio. Sincronização real ainda depende do diagnóstico no aparelho do usuário.

## 21/12/2026 — Descarte local de pendência sem registro na planilha (v20)

- O teste do proprietário confirmou conexão/leitura de 15 registros. A fila identificou “Outro” com Lançamento original não encontrado; o proprietário informou provável exclusão manual e autorizou descartá-lo.
- Adicionado botão Descartar pendência somente quando o receptor já informou Lançamento original não encontrado. A ação exige escolha no cartão e não executa nenhuma escrita/remontagem de linha no Google Sheets.
- O registro fica arquivado no próprio IndexedDB (deleted, discardedLocally e status discarded), disponível em Excluídos e no backup. A fila não o envia, e o descarte é preservado na exportação/importação de backup. Nenhum lançamento real ou chave foi incluído no código.
- Descarte conferido transacionalmente contra o snapshot e erro atual; recusa mudanças concorrentes. O botão usa o mesmo lock da sincronização. Revisão/ACK tardio não reativam o registro. Demais pendências continuam pelo fluxo normal após o descarte.
- Verificados sintaxe e testes simulados de elegibilidade, retenção dos dados/ID, conflito concorrente, backup, bloqueio de edição/ACK do descarte e continuidade da fila. Apps Script, fórmulas, painel, contador e D1 preservados.
- Publicação pelo fluxo existente main → Cloudflare. O descarte da cópia no aparelho do proprietário depende do clique no cartão “Outro”; não foi executado remotamente nesta etapa.

## 21/12/2026 — Contador de exclusões pendentes (v21)

- Imagens do proprietário mostraram filas distintas em perfis/celular e 0 pendentes apesar de falha em Teste 1. Identificado que o contador filtrava deleted antes de contar, enquanto a fila envia exclusões pendentes.
- Contador agora considera toda a fila, incluindo exclusões e excluindo descartes locais; sincronizados e totais permanecem restritos aos ativos. Aviso indica exclusões pendentes e caminho Conferir lançamentos → Mostrar → Excluídos. Erro de envio também identifica quando o registro está excluído.
- Nenhuma pendência descartada automaticamente: autorização anterior era para Outro, não para Teste 1. Cada aparelho/perfil mantém armazenamento, conexão e fila próprios; consulta da planilha preserva alterações locais.
- Testes: 12 ativos sincronizados + exclusão pendente mostra 1 pendente; descarte local não entra na fila/contagem; erro inclui indicador de exclusão; sintaxe válida. Cache passa a v21. Publicação pelo fluxo existente main → Cloudflare; conferir check do commit. Sem alterações em Apps Script, D1, painel ou dados do proprietário.

## 22/12/2026 — Reinício autorizado do controle de despesas (v22)

- Proprietário solicitou zerar os registros e cadastrar novamente, informando uso individual; confirmou todos os aplicativos fechados antes da limpeza.
- Aba Despesas 2027 (sheetId 7302702) tinha 14 IDs. Executada uma operação atômica: duplicação nativa para Backup Despesas 22-12-2026 (sheetId 7302722), limpeza de userEnteredValue e note em A4:Q202 e W4:W202. R:V, cabeçalhos, validações e outras abas preservados. Leitura posterior confirmou entradas vazias, backup idêntico nos valores/notas e fórmulas/validações preservadas. Resumos dependentes recalculam naturalmente.
- Criada /reiniciar-despesas/, fora do escopo do service worker /despesas/, para preparar cada perfil/aparelho sem executar a fila antiga. Usuário precisa usar essa página em cada local antes de reabrir o app em cache. Não faz chamadas ao receptor nem escreve na planilha.
- Epoch local despesas-2026-12-22-reinicio-1: backup e limpeza de expenses, histórico somente leitura, data da consulta e rascunho na mesma transação IndexedDB. Perfil e conexão preservados. Backup anterior exportável. Novos registros não são apagados em recarregamentos futuros. App v22 aplica a mesma preparação antes de qualquer sincronização.
- Corrigido separador entre status e autoria em payloadForSync: com observações vazias, o texto do status era colado a Registrado por e dificultava a leitura de volta. Partes agora separadas por duas quebras de linha. Não alterados dados do backup anterior.
- Testes: reinício atômico, backup completo local, preservação de conexão/perfil, uma única aplicação protege novos registros, falha preserva estado anterior, separação de status/autoria e sintaxe dos módulos/página. A planilha foi zerada; limpeza de cada aparelho depende de abertura da versão nova ou clique em Preparar na página de reinício. Nenhum novo lançamento de teste foi criado na planilha.
- Publicação pelo fluxo main → Cloudflare; conferir check remoto. Não importar backups antigos para o controle novo durante o teste. Não executar código de instalação nem alterar D1/painel/contador.

## 22/12/2026 — Origem simples dos novos lançamentos (v23)

- Proprietário aprovou identificação automática e pediu simplicidade. Cada cadastro novo recebe plataforma genérica e UUID aleatório persistido no navegador/perfil (settings/deviceOrigin), exibido como Origem: Windows · TPA-XXXXXXXX ou Android · TPA-XXXXXXXX. O UUID completo é guardado para distinguir instalações; os primeiros oito caracteres são a apresentação curta. Sem formulário/configuração nova ou identificador físico do equipamento.
- Origem do cadastro preservada ao editar, importar backup e consultar em outro aparelho. Registros anteriores sem origem permanecem sem atribuição retroativa. O receptor existente persiste a origem como linha nas observações, antes da autoria; a leitura do app recupera o campo e evita duplicar a linha na exibição/edição. Nenhuma coluna ou versão nova do Apps Script necessária.
- Conexão e limpeza recente preservadas. RESET_EPOCH continua despesas-2026-12-22-reinicio-1; atualização v23 não causa novo reinício. Limpar dados do site gera outra instalação; outro perfil do navegador também tem outro ID.
- Testes passaram para estabilidade, IDs diferentes em perfis novos, ida/volta pelo receptor existente, preservação no backup, legado sem origem, plataforma e rejeição de metadados inválidos; sintaxe validada. Implantação main → Cloudflare; conferir check remoto. Não criadas despesas reais para teste.

## 22/12/2026 — Local, Categoria, Configurações e guia (v24)

- Solicitação do proprietário: preencher Local/Categoria no frontend, janela de Configurações com cadastros e opções de primeiro acesso, guia passo a passo.
- Adicionados campos opcionais Local e Categoria no cadastro/edição e na consulta/busca. Sem atribuições inventadas nos registros antigos.
- Janela modal Configurações com abas Locais, Categorias e Geral. Geral reúne perfil autodeclarado, conexão/teste, backups e reinício somente deste aparelho. Primeiro acesso sem perfil abre Geral; o formulário permanece disponível após continuar. Cadastros permitem adicionar/editar/excluir até 200 nomes de até 120 caracteres por lista; alterações não reescrevem despesas anteriores.
- Cadastros são locais por perfil/aparelho e acompanham o backup JSON. Importação combina nomes sem duplicação e grava despesas/cadastros atomicamente, recusando conflitos sem alteração parcial. Cópias antigas continuam aceitas.
- Reinício local recorrente faz backup automático das despesas e cadastros, limpa despesas/histórico/rascunho e preserva perfil, origem, conexão, listas e epoch da migração de 22/12. Não limpa a planilha. Backup anterior exportável; não há novo reset automático nesta versão.
- Receptor completo atualizado disponível em despesas/Codigo.gs.txt, protocolo 5. Escreve Local em B e Categoria em D, consulta ambos, mantém R:V e respeita clientes antigos que omitem os campos. O app verifica a versão antes de enviar os campos; receptor antigo deixa despesa pendente com instrução de atualização em vez de confirmar perda de dados.
- Importante: nenhuma alteração executada na conta Google/implantação Apps Script nesta etapa. Responsável precisa substituir Código.gs e publicar Nova versão na implantação atual, mantendo /exec, SYNC_KEY e APP_ORIGIN. Guia inclui procedimento; não declarar B/D em produção verificados até atualização e teste real.
- Guia de utilização em despesas/guia.html e fonte guia.md, acessível pelo app e incluído no cache offline. Tem impressão/salvar PDF, primeiro acesso, cadastros, lançamento, status, origem, moedas/cotações, envio/consulta, exclusão/restauração/descarte, backup, reinício e atualização do receptor.
- Testes simulados passaram: cadastro/edição/leitura/limpeza de B/D; clientes antigos preservam classificação; repetição não duplica; R:V não escritos; validação e backup de cadastros; rollback de importação conflitante; edição e reinício preservam configurações; protocolo antigo bloqueia perda dos campos. Sintaxe e estrutura HTML (IDs únicos, abas e grupos) conferidas. Sem navegador disponível para conferência visual nesta etapa, sem despesas reais de teste ou mudanças na planilha.
- Publicação de frontend/documentação pelo fluxo main → Cloudflare; conferir check remoto. Site principal, painel, contador, D1 e dados existentes preservados.

### Conferência da publicação v24 — 22/12/2026

Commit funcional 08919244f0139213781f6cf9dac572e53db0e8a1 confirmado no Cloudflare Pages como completed/success. Domínio retornou formulário com Local/Categoria, janela settingsDialog e rodapé v24; guia e receptor publicados. Ajustado também o caminho de falha de armazenamento para abrir Configurações → Geral e mostrar a mensagem, agora que o formulário de identificação está no modal. Cache v24r1 recebe esse ajuste. Não houve login ou alteração na implantação Google: atualização do Código.gs/protocolo 5 e teste real das colunas B/D continuam pendentes na conta do responsável.

## 22/12/2026 — Cadastros compartilhados e fila offline (v25)

- Proprietário solicitou sincronizar Locais/Categorias como as despesas e indicou aba Cad_Locais-Categoria. Metadados e leitura confirmaram sheetId 1612216107, títulos A1 Cadastro de Locais e D1 Cadastro de Categorias, sem nomes no trecho consultado. Nenhuma célula real foi alterada nesta implementação.
- Receptor protocolo 6 em despesas/Codigo.gs.txt inclui consulta dos cadastros e operações autenticadas de inclusão/renomeação/exclusão. Usa A2:A para locais e D2:D para categorias; preserva títulos, colunas vizinhas, validações e despesas. Lê o grid existente; aceita até 200 nomes de 120 caracteres por lista e recusa fórmulas/duplicações manuais.
- Operações recebem UUID/identificação persistente e data; recibos recentes ficam nas notas de A1/D1 (sem novas colunas). Reenvio após perda de resposta não duplica operação; recibos antigos removidos elevam limite de antiguidade para recusar replays inseguros. Lock serializa escrita/consulta. Conflito de renomeação não sobrescreve outro nome. Respostas antigas não substituem um cache com referência de atualização mais recente.
- Cache IndexedDB e fila de operações permitem cadastrar/editar/excluir offline. Cadastros locais anteriores são preparados para envio automaticamente. Consulta mescla a base remota com pendências e ACK remove somente a operação confirmada, preservando alterações feitas durante o envio.
- Configurações mostra pendências/erros e botão Sincronizar cadastros em ambas as abas. Cadastro salvo tenta enviar automaticamente; botão de despesas Sincronizar agora também sincroniza cadastros. Atualizar da planilha consulta os cadastros quando protocolo 6 está disponível. Testar conexão também lê a aba de cadastros, sem escrita.
- Backup inclui listas e fila de cadastros com IDs; importação preserva operações, atomicamente com despesas. Reinício local de despesas mantém cadastros/fila e arquiva ambos no backup. Nenhum reset novo: epoch de 22/12 preservado.
- Guia atualizado para uso compartilhado, limites, conflitos, edição manual na planilha e atualização única do receptor. Não houve alteração na conta Google/Apps Script: responsável ainda precisa substituir Código.gs e publicar Nova versão na implantação existente mantendo /exec, chave e APP_ORIGIN.
- Testes simulados passaram para migração de listas antigas, múltiplos aparelhos, inclusão/edição/exclusão offline, ACK perdido, alteração durante envio, resposta remota atrasada, backup/restauração da fila, cabeçalhos/colunas vizinhas preservados, conflito e versão antiga rejeitada. Testes de despesas/categorias B/D e R:V também passaram. Sintaxe validada. Sem navegador disponível para QA visual nesta etapa; nenhum dado real de teste gravado.
- Publicação via main → Cloudflare; conferir check remoto. A sincronização real dos cadastros só pode ser verificada após instalação do receptor protocolo 6 pelo responsável.

## 22/12/2026 — Documentos/downloads no cache offline (v26)

- Proprietário mostrou Codigo.gs.txt exibindo a tela principal. Identificado o service worker tratando toda requisição navigate como abertura do app, inclusive documentos.
- Shell offline restrito a /despesas/ e index.html. Guia HTML/Markdown usa o próprio conteúdo em cache; outros documentos/downloads, inclusive Codigo.gs.txt, seguem a rede normalmente, sem substituição pelo formulário. Link do código no guia recebeu atributo download.
- Teste reproduzido com mock do CacheStorage e corrigido: raiz/query/index retornam app; guia retorna guia; código e arquivo inexistente não são interceptados. Sintaxe validada; cache atualizado para v26. Nenhuma mudança em IndexedDB, registros, conexão ou receptor.
- Publicação via main → Cloudflare. Em aparelhos com worker antigo, abrir o app principal e atualizar para receber v26; disponibilizada cópia do código atual diretamente pelo chat para evitar o cache antigo.


## 22/12/2026 — Menu APP's e organização da planilha (preparado)

- Incluído Início → APP's → Despesas nos menus de computador e celular das páginas que já têm navegação Início, com caminhos relativos corretos nas subpastas blog/products. Reutiliza submenus do Nicepage, com cores e foco de teclado em menu-apps.css.
- Alteração preparada em branch separada; main e publicação de produção aguardam autorização explícita. Não confundir commit da branch com publicação no domínio. Estrutura HTML e caminhos conferidos; teste visual não concluído porque o Chromium disponível não tem binário executável neste ambiente.
- Proprietário confirmou funcionamento da sincronização após substituir e implantar Código.gs; confirmou também despesas presente no GitHub e na pasta Windows oficial após Pull pelo GitHub Desktop. Alterações locais antigas continuam guardadas em stash, sem restauração/descarte nesta sessão.
- A planilha operacional permanece no Google Sheets. Arquivo Excel na pasta pública serviria para download, não como receptor de sincronização. Recomendação: disponibilizar um modelo vazio copiável para outros usuários e documentar a conexão; criação automática depende de decisão posterior, ainda não implementada. Não publicar planilha pessoal, chave ou dados do grupo.


### Publicação autorizada — menu APP's (22/12/2026)

Proprietário autorizou publicar a alteração preparada em 15a6fcc. Envio pela main → Cloudflare Pages; conferir check do commit enviado para confirmar a conclusão. Menu Início → APP's → Despesas incluído nas navegações desktop/móvel. Estrutura e caminhos verificados; conferência visual permanece pendente. Planilha e receptor existentes preservados, sem criação automática ou modelo público nesta etapa.
