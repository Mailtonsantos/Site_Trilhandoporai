# Continuidade e transferência de computador

Atualizado em 20/11/2026. Documentação única de site, /links e painel, consolidada a partir dos arquivos locais, Git e registros dos chats “Site - Trilhando por aí (GitHub)” e “Site - Links - Trilhando por aí (GitHub)”. O desenvolvimento passa a ser centralizado no primeiro chat.

## Estado atual

- Site publicado: https://trilhandoporai.com.
- GitHub: https://github.com/Mailtonsantos/Site_Trilhandoporai.git, branch `main`.
- Última versão com alterações funcionais: `ea5b4b0ba91265aa531958ef8b4f3fdb5e4762e7` (`ea5b4b0`) — controles de Links e fundo móvel no painel. Na conferência anterior à consolidação documental em 20/11/2026, HEAD, origin/main e main no GitHub coincidiam nesse commit.
- Última publicação verificada: `b1ecbd3` (documentação), com Cloudflare Pages concluído com sucesso em 20/11/2026. A publicação funcional anterior, `ea5b4b0`, foi conferida no chat de Links.
- `/links`: https://trilhandoporai.com/links, publicada inicialmente em `dc8819d`. `ab956bf` é a versão histórica que introduziu painel e contador, não a versão atual.
- Em 18/11, o proprietário confirmou acesso normal ao painel e funcionamento do contador público. O FormSubmit também foi ativado e teve entrega de e-mail confirmada anteriormente.
- Documentação iniciada localmente em 19/11 e consolidada em 20/11. Consolidação publicada no commit b1ecbd3d414d6d2804609983203727ceccb7c96f (b1ecbd3), confirmado na branch main do GitHub em 20/11/2026. A verificação Cloudflare Pages desse commit terminou com sucesso e o domínio serviu CONTINUIDADE.md idêntico ao arquivo enviado. A versão de código funcional continua sendo ea5b4b0; b1ecbd3 altera apenas documentação. O registro da confirmação integra a documentação compartilhada; commits apenas documentais posteriores não representam nova versão funcional.

## Links e painel — estado publicado

- A seção Links já foi publicada em `ea5b4b0`: largura máxima de 240–560 px e altura mínima de 56–160 px dos botões; a altura cresce quando o texto precisa de espaço.
- Gerenciamento de até 30 quadros: adicionar, remover, reordenar, editar título, subtítulo, endereço, ícone, destaque, visibilidade e abertura em nova aba.
- Fundo móvel até 760 px: imagem por caminho/HTTPS, enquadramento horizontal e escurecimento, preservando o fundo do computador.
- Logomarca compartilhada com Identidade e páginas, sem campo duplicado. Salvar rascunho não altera o público; Revisar e publicar grava os parâmetros no D1.
- Compatibilidade com configurações antigas sem reinstalar ou migrar o D1; não executar schema.sql para ativar Links. Valores iniciais de 340 px de largura e 70 px de altura mínima não substituem os valores atuais publicados no banco.
- A conferência anterior em produção confirmou aplicação dos parâmetros em /links e contador funcionando. O painel permaneceu protegido pelo Cloudflare Access; sua interface privada não foi inspecionada em produção naquela sessão, mas o fluxo foi testado localmente.
- Arquivos principais: links.html, links.css, links-painel.js, configuracoes-site.js, functions/_lib/links.js, functions/_lib/core.js, functions/_lib/panel.js e functions/api/admin/[[action]].js.

## Pasta oficial

`C:\App\Site\Trilhando por Aí\Site_Trilhandoporai`

Somente essa pasta é a cópia de trabalho. O antigo repositório em `C:\Users\mailton.santos\Desktop\Mailton\HTML\Trilhando por Aí\Site_Trilhandoporai` foi comparado com a nova cópia e enviado à Lixeira. A pasta pai com arquivos originais e o projeto modelo não são a cópia de trabalho atual.

## O que copiar

Copiar a pasta Site_Trilhandoporai inteira, incluindo `.git`, todos os arquivos ocultos, `functions`, `configuracao`, `images`, `fonts`, `files`, `blog` e `products`. README.md, CONTINUIDADE.md e HISTORICO-AJUSTES.md devem acompanhar a cópia. Não há necessidade de copiar a pasta de trabalho temporária do chat.

O projeto não depende do nome do perfil de usuário. É recomendável manter o mesmo caminho C:\App no outro computador, mas outro caminho também funciona. Informar o caminho correto ao retomar as edições.

## O que permanece na nuvem

Trocar de computador NÃO move o site nem exige recriar os serviços:

- Cloudflare Pages: projeto `site-trilhandoporai`; publicação automática da branch main.
- D1: banco `trilhando-configuracoes`, associado como `SITE_DB`.
- D1 armazena o rascunho, configurações publicadas e contagem de visualizações. Esses dados NÃO são incluídos na cópia da pasta nem em um clone Git.
- Cloudflare Access: aplicativo Painel Trilhando por Aí, permitindo o e-mail `trilhandoporai.of@gmail.com`, com login One-time PIN.
- Caminhos protegidos: `/painel`, `/painel/*`, `/api/admin/*`.
- `ACCESS_ISSUER`: `https://little-recipe-72bd.cloudflareaccess.com`.
- `ACCESS_AUD`: configurado nas variáveis do Pages. A referência é a Tag de AUD do aplicativo existente. Não criar um aplicativo novo sem atualizar esse valor.
- FormSubmit: destino `trilhandoporai.of@gmail.com`, já ativado.

Para trabalhar de casa no MESMO site, não é necessário exportar/reimportar o D1. Exportar o banco é uma providência de backup ou migração de infraestrutura, não um requisito da mudança de computador.

## No outro computador

1. Instalar Git, se necessário, e copiar a pasta completa.
2. Abrir a pasta oficial do projeto na ferramenta de edição.
3. Conferir `git status`, `git remote -v` e `git log -1 --oneline` antes de editar.
4. Se houver alterações locais, preservá-las antes de atualizar a cópia pelo GitHub. Não usar reset destrutivo nem sobrescrever arquivos para sincronizar.
5. Autenticar no GitHub quando necessário para enviar alterações. A pasta `.git` preserva histórico e destino, mas não garante que as credenciais do computador anterior sejam transferidas.
6. Para administração: entrar no painel com o e-mail autorizado e o código recebido. Não compartilhar códigos de login.

## Dois fluxos distintos

### Alterações no código

Editar arquivos → conferir computador/celular → registrar commit → enviar ao GitHub quando autorizado → aguardar Cloudflare → verificar no domínio público.

Salvar arquivos NÃO publica o site. Não executar push forçado. Documentar mudanças manuais relevantes feitas fora do painel. Após editar em um computador, enviar ou copiar a versão atual antes de continuar no outro; evitar duas cópias editadas simultaneamente.

### Alterações no painel

Editar campos → Salvar rascunho → Revisar e publicar. O rascunho não deve afetar o site. Publicar configurações modifica o D1 e NÃO gera commit no GitHub. As próximas aberturas das páginas recebem os valores publicados.

`functions/_lib/defaults.js` e `configuracao/schema.sql` são valores iniciais, não um backup atualizado do D1. Não sobrescrever configurações atuais com esses arquivos. A instalação SQL usa INSERT OR IGNORE para preservar registros existentes.

## Visualização e verificação

- Abrir index.html diretamente permite conferir o HTML local; a integração de configurações e contador é ignorada em file://.
- Para testar Functions e D1 localmente, usar Cloudflare Wrangler com bindings de desenvolvimento. Não copiar credenciais de produção para arquivos públicos.
- Sem banco/proteção configurados, o painel deve recusar acesso e o site conserva o HTML original. Não criar bypass de autenticação para facilitar testes.
- Os testes automatizados usados na conversa foram executados em arquivos temporários do computador anterior. Eles não constituem uma suíte instalada no repositório. A compilação das Functions e os fluxos principais foram verificados antes da publicação.

## Conferência após futuras publicações

- Página inicial abre no topo e o menu não cobre o título.
- No celular: imagens em duas colunas, palavras inteiras, botões proporcionais e conteúdo sem atraso de entrada.
- Nossa história: abrir, rolar, fechar pelo X, clique externo e Esc.
- Redes sociais/WhatsApp: endereços e número corretos; não enviar mensagens de teste sem necessidade.
- Contato: assunto identificado e confirmação; troca de e-mail requer ativação do novo destino no FormSubmit.
- Painel: login correto, rascunho separado, revisão e publicação.
- /links: quadros e destinos, dimensões responsivas, fundo móvel, logomarca compartilhada e aplicação das configurações publicadas.
- Contador no rodapé: visualizações reais, incluindo recarregamentos; não é número de pessoas únicas.

## Preferências e pendências

- Trabalhar por etapas, com linguagem simples e preservando ajustes manuais.
- Alterações de celular devem preservar desktop, exceto quando o pedido incluir ambos.
- Avisar claramente quando uma mudança está apenas local. Publicar após solicitação do proprietário.
- WhatsApp atual é provisório: +55 83 98881-3958. Substituir pelo oficial quando informado.
- História completa ainda será fornecida; existe texto provisório na janela. Se já tiver sido preenchida pelo painel, consultar o D1/painel antes de editar o HTML.
- Créditos Freepik foram retirados dos blocos; falta reuni-los em Nossa equipe. Referências preservadas em configuracao/CREDITOS-PENDENTES.md.
- Novos cartões de expedições podem ser adicionados pelo painel; a página HTML de detalhes não é criada automaticamente.
- Logomarca por caminho/URL: ainda não existe upload de arquivo pelo painel.
- Banner da Patagônia informa 15 dias, enquanto o subtítulo inicial informa 16 dias. Essa divergência foi comunicada; confirmar a duração antes de uniformizar as peças.

## Atualização de 18/12/2026 — Despesas offline

Incluído aplicativo em `despesas/`, versão 18, migrado do ChatGPT Sites v17 por solicitação do proprietário. Destino https://trilhandoporai.com/despesas/, publicado pelo fluxo existente da main. Conferir deploy antes de declarar migração publicada. A documentação histórica de novembro acima foi preservada. O repositório foi consultado na main 3e2bf3f antes desta alteração; a pasta Windows não foi acessada ou sincronizada nesta sessão, que usa uma cópia temporária no ambiente Work.

Arquivos do site principal, painel, Functions, Access e D1 preservados. O service worker do app atende somente /despesas/. Dados offline do endereço antigo não aparecem automaticamente no novo; exportar/importar backup, informar perfil e configurar novamente conexão /exec e chave. Verificar eventual restrição de origem do Apps Script para https://trilhandoporai.com. Nenhuma conexão, chave ou despesa pessoal foi enviada ao Git. Sincronização real e dados do aparelho aguardam validação pelo proprietário.


### Publicação conferida em 18/12/2026

Commit funcional `127c13434588992dc22b6d0d316ee30b66215855` enviado à main. A verificação Cloudflare Pages terminou em completed/success (Deployed successfully). No navegador, https://trilhandoporai.com/despesas/ abriu a versão 18, a consulta de lançamentos funcionou e apareceu “Pronto para abrir offline”. Sincronização com a planilha não executada por depender das configurações do aparelho. Registros antigos e serviço anterior preservados.

## 21/12/2026 — Pendência de sincronização e diagnóstico v19

O app ganhou Testar conexão em Conectar à planilha. O teste apenas consulta capabilities e list com os campos atuais, sem criar/alterar despesas e sem importar o resultado; requer salvar separadamente caso se alterem os campos de conexão. Erros de envio agora mostram o lançamento que interrompeu a fila. Erros do receptor são preservados e timeout identifica a operação e a origem real do app.

Validado com simulações e verificação de sintaxe. A causa da falha real ainda está pendente; não declarar sincronização resolvida apenas porque doGet abre sem login. Próximo passo: executar Testar conexão no aparelho com a conexão do grupo e analisar o resultado. Não apagar armazenamento, alterar IDs, ignorar conflitos ou recriar lançamentos. Código do Apps Script fornecido pelo usuário foi apenas lido; não modificado na conta Google. Publicação solicitada pelo fluxo existente desta correção; conferir check do Cloudflare para a versão enviada.

## 21/12/2026 — v20, descarte local autorizado

Conexão e consulta de 15 registros confirmadas pelo proprietário. Causa do bloqueio da fila identificada: “Outro” tenta corrigir um registro ausente da planilha (provável exclusão manual). Proprietário autorizou descartar. Implementado Descartar pendência no cartão com esse erro: arquiva somente neste aparelho e preserva cópia em Excluídos/backup, sem recriar/excluir qualquer linha no Google. Backup importado mantém descarte; itens arquivados não são reenviados. Clique ainda necessário no aparelho do proprietário, seguido da conferência das pendências restantes. v20 não aplica descarte automático por nome. Testes simulados passaram; verificar check remoto do commit enviado para confirmar publicação.

## 21/12/2026 — v21, filas por aparelho e exclusões

Corrigido contador que escondia exclusões pendentes e podia exibir 0 pendentes com fila bloqueada. Agora conta exclusões, orienta localizar em Mostrar → Excluídos e exclui descartes locais. Testes simulados passaram. Outro pode ser descartado conforme autorização anterior; Teste 1 é outra pendência e não foi descartado automaticamente. Segundo perfil e celular mostraram mensagens antigas: atualizar app sem limpar armazenamento e conferir v21 no rodapé. Sincronizar envia a fila local; Atualizar da planilha consulta o grupo preservando edições locais. Conferir resultado remoto do commit para confirmar publicação.

## 22/12/2026 — Controle zerado para novo cadastro (v22)

Reinício autorizado pelo proprietário, após confirmar apps fechados. 14 registros de Despesas 2027 preservados na aba Backup Despesas 22-12-2026 (7302722). Entradas A4:Q202 e W4:W202 e suas notas foram limpas; conferidos backup, cabeçalhos, fórmulas R:V e validações. Nenhuma outra aba foi limpa.

Abrir https://trilhandoporai.com/reiniciar-despesas/ em cada perfil e no celular antes de reabrir o app antigo, clicar Preparar este aparelho para o novo cadastro. Essa página não sincroniza e não é controlada pelo service worker de /despesas/. Usa o mesmo IndexedDB do domínio. O epoch despesas-2026-12-22-reinicio-1 cria backup local e limpa fila/histórico/rascunho atomicamente uma única vez; mantém perfil/conexão. App v22 também executa o preparo antes de sincronizar. Backup anterior exportável. Não reimportar antigos durante o teste. Novo cadastro deve ser feito primeiro em um aparelho, depois sincronizado e consultado nos demais; não repetir a mesma despesa manualmente em todos.

Falha anterior de conexão/leitura foi superada (15 registros consultados pelo proprietário em 21/12); pendências de IDs removidos motivaram o reinício. Corrigida também concatenação de status/autoria quando notes vazio. Testes simulados passaram; planilha zerada e verificada; ainda pendentes preparo dos aparelhos, primeiro cadastro novo e confirmação real do envio.

## 22/12/2026 — Identificação de origem v23

Novos registros incluem origem automática exibida como Windows/Android/etc. · TPA-XXXXXXXX. ID de instalação persistente em settings/deviceOrigin, UUID completo em metadata, etiqueta curta na lista. Não é serial físico; navegador/perfil tem ID próprio e limpeza de dados gera novo. Não há configuração nova pelo usuário. A origem indica onde foi criado, não onde foi consultado/editado. Notas transportam metadata para compatibilidade com Apps Script; backup preserva origem. Testes simulados passaram. Nenhum novo reset: epoch de v22 preservado. Registros antigos não recebem origem inventada. Conferir publicação do commit e atualizar o app antes do novo cadastro.

## 22/12/2026 — v24, organização do app e atualização pendente do receptor

Novo frontend com Local/Categoria em cadastro e edição. Configurações: Locais/Categorias (cadastros locais) e Geral (perfil, conexão/teste, backup, reinício local). Listas vão no JSON e são combinadas na importação, atomicamente com despesas. Reinício recorrente local guarda backup de despesas e cadastros; mantém perfil/conexão/origem/listas/epoch, não apaga a planilha. Sem novo reset da migração.

Guia: https://trilhandoporai.com/despesas/guia.html (também offline; pode imprimir/salvar PDF). Receptor completo: https://trilhandoporai.com/despesas/Codigo.gs.txt. Protocolo 5 preenche e consulta B Local / D Categoria, preservando R:V e campos omitidos por clientes antigos. O responsável ainda precisa instalar esse código no Apps Script existente e publicar Nova versão mantendo /exec e propriedades. App bloqueia envio dos novos campos ao protocolo anterior e preserva pendência. Após instalação, testar com uma despesa real autorizada e conferir B/D; nenhuma gravação real feita nesta etapa.

Testes de lógica/integração simulada, sintaxe e marcação passaram; conferência visual não disponível. Publicação frontend via main → Cloudflare. Não recriar serviços nem limpar registros existentes.

### Conferência da publicação v24 — 22/12/2026

Commit funcional 08919244f0139213781f6cf9dac572e53db0e8a1 confirmado no Cloudflare Pages como completed/success. Domínio retornou formulário com Local/Categoria, janela settingsDialog e rodapé v24; guia e receptor publicados. Ajustado também o caminho de falha de armazenamento para abrir Configurações → Geral e mostrar a mensagem, agora que o formulário de identificação está no modal. Cache v24r1 recebe esse ajuste. Não houve login ou alteração na implantação Google: atualização do Código.gs/protocolo 5 e teste real das colunas B/D continuam pendentes na conta do responsável.

## 22/12/2026 — v25, Locais/Categorias na planilha

Cadastro compartilhado aponta à aba Cad_Locais-Categoria (1612216107), Local A2:A, Categoria D2:D; cabeçalhos A1/D1 preservados. Aba lida e identificada, sem escrita real nesta etapa. Frontend com fila offline de operações e confirmação individual; listas locais anteriores migram para envio. Consultas preservam pendências. Sincronizar cadastros envia/consulta ambas as listas; Sincronizar agora também as inclui. Opções recebidas ficam em cache e disponíveis offline. Edição/exclusão de cadastros não reescreve despesas antigas.

Receptor completo atualizado para protocolo 6 em https://trilhandoporai.com/despesas/Codigo.gs.txt. Responsável precisa substituir código e publicar Nova versão na implantação existente. Manter /exec, SYNC_KEY e APP_ORIGIN. Não criar nova aba ou nova conexão. Notas de A1/D1 guardam recibos: não apagar essas notas para resolver erros. Até instalar o receptor, o app preserva alterações pendentes e mostra a orientação.

Testes simulados de fila, migração, múltiplos aparelhos, conflitos, reenvio/ACK e preservação de despesas passaram. Backup inclui fila de cadastros; reinício local de despesas a preserva. Nenhum reset adicional. Guia atualizado; resultado real ainda pendente após atualização do Apps Script na conta Google. Conferir check remoto da versão enviada.

## 22/12/2026 — v26, abertura de arquivos corrigida

Worker antigo enviava a tela do app em qualquer navegação dentro do escopo, fazendo Codigo.gs.txt e guia abrirem incorretamente. v26 restringe shell à raiz/index do app e mantém documentos com o conteúdo correto. Atualizar app principal para receber worker novo; não limpar dados do navegador. Testes simulados passaram. Receptor continua protocolo 6, sem mudança do conteúdo; atualização manual na conta Google continua necessária se ainda não aplicada.


## 22/12/2026 — Menu APP's e organização da planilha (preparado)

- Incluído Início → APP's → Despesas nos menus de computador e celular das páginas que já têm navegação Início, com caminhos relativos corretos nas subpastas blog/products. Reutiliza submenus do Nicepage, com cores e foco de teclado em menu-apps.css.
- Alteração preparada em branch separada; main e publicação de produção aguardam autorização explícita. Não confundir commit da branch com publicação no domínio. Estrutura HTML e caminhos conferidos; teste visual não concluído porque o Chromium disponível não tem binário executável neste ambiente.
- Proprietário confirmou funcionamento da sincronização após substituir e implantar Código.gs; confirmou também despesas presente no GitHub e na pasta Windows oficial após Pull pelo GitHub Desktop. Alterações locais antigas continuam guardadas em stash, sem restauração/descarte nesta sessão.
- A planilha operacional permanece no Google Sheets. Arquivo Excel na pasta pública serviria para download, não como receptor de sincronização. Recomendação: disponibilizar um modelo vazio copiável para outros usuários e documentar a conexão; criação automática depende de decisão posterior, ainda não implementada. Não publicar planilha pessoal, chave ou dados do grupo.


### Publicação autorizada — menu APP's (22/12/2026)

Proprietário autorizou publicar a alteração preparada em 15a6fcc. Envio pela main → Cloudflare Pages; conferir check do commit enviado para confirmar a conclusão. Menu Início → APP's → Despesas incluído nas navegações desktop/móvel. Estrutura e caminhos verificados; conferência visual permanece pendente. Planilha e receptor existentes preservados, sem criação automática ou modelo público nesta etapa.
