# Trilhando por Aí

Site público: https://trilhandoporai.com

Links oficiais: https://trilhandoporai.com/links

Painel privado: https://trilhandoporai.com/painel

Repositório: https://github.com/Mailtonsantos/Site_Trilhandoporai.git

## Comece por aqui

- [Continuidade e transferência de computador](CONTINUIDADE.md)
- [Histórico dos ajustes](HISTORICO-AJUSTES.md)
- [Configuração e operação do painel](configuracao/ATIVACAO-PAINEL.md)
- [Créditos pendentes para Nossa equipe](configuracao/CREDITOS-PENDENTES.md)

Pasta de trabalho atual: `C:\App\Site\Trilhando por Aí\Site_Trilhandoporai`.

As alterações de arquivos são publicadas pelo GitHub → Cloudflare Pages. As configurações salvas pelo painel ficam no banco D1 do Cloudflare, separadas do Git. Consulte CONTINUIDADE.md antes de mover o projeto ou redefinir configurações.

Site, /links e painel são partes deste único projeto e usam a mesma documentação de continuidade e histórico. O desenvolvimento está centralizado no chat “Site - Trilhando por aí (GitHub)”. A seção Links do painel já permite gerenciar quadros, dimensões dos botões e fundo móvel; a logomarca é compartilhada com Identidade e páginas.

## Aplicativo de despesas

Aplicativo offline da Patagônia: https://trilhandoporai.com/despesas/.
Código estático em `despesas/`, importado da versão 17 do ChatGPT Sites e adaptado para esta subpasta (versão 18). A publicação usa o mesmo GitHub → Cloudflare Pages. Não requer build próprio, DNS novo, D1 ou alterações no painel.

Ao mudar do endereço ChatGPT Sites, exportar e importar o backup no mesmo aparelho e configurar novamente endereço /exec e chave do Apps Script. Não compartilhar a chave nem gravá-la no Git. O backup contém lançamentos, mas não inclui a conexão nem o perfil. Validar sincronização no novo domínio; se o Apps Script restringir origens, autorizar https://trilhandoporai.com no receptor existente.

Na versão 19, use **Conectar à planilha → Testar conexão** para verificar receptor e leitura do histórico sem gravar despesas. O teste usa os campos preenchidos e não salva a conexão. Os erros de envio identificam o lançamento que interrompeu a fila. Consultas sem resposta não comprovam falha na gravação nem perda de dados.

Na versão 20, um registro recusado pelo receptor por “Lançamento original não encontrado” oferece **Descartar pendência**. Use somente quando a exclusão da linha foi intencional. O descarte é local, mantém cópia em Excluídos/backup, não altera a planilha e libera a fila após a confirmação no cartão.

Reinício autorizado em 22/12/2026 (v22): antes de reabrir uma cópia antiga, use https://trilhandoporai.com/reiniciar-despesas/ em cada perfil/celular. A preparação arquiva os dados anteriores e limpa a fila uma única vez, preservando perfil e conexão. A planilha mantém a aba Backup Despesas 22-12-2026. Não importe o backup antigo durante o teste do cadastro novo.

Desde a versão 23, cada novo lançamento mostra automaticamente sua origem, por exemplo **Windows · TPA-8F32C1A9**. O identificador representa o navegador/perfil e é preservado na planilha/backup. Não há cadastro adicional do aparelho; limpar dados do site gera outro código.

## Configurações e guia do aplicativo (v24)

- Guia passo a passo: https://trilhandoporai.com/despesas/guia.html — disponível offline após preparar o app; impressão/salvar PDF e download em texto.
- Configurações reúne as abas Locais, Categorias e Geral. Local e Categoria aparecem no cadastro/edição; listas locais acompanham backup.
- Para gravar e consultar as colunas B (Local) e D (Categoria), atualizar o Apps Script existente com despesas/Codigo.gs.txt (protocolo 5), seguindo a seção do responsável no guia. Manter URL /exec e propriedades; não recriar a implantação.
- Testes sem dependências: executar, na raiz, node tests/despesas/storage.mjs, node tests/despesas/protocol.mjs e node tests/despesas/receiver.cjs. Usam dados fictícios, sem acesso à planilha.

Na versão 25, Locais e Categorias passam a ter sincronização compartilhada pela aba Cad_Locais-Categoria (A/D, abaixo dos cabeçalhos). O cadastro funciona offline com fila durável, consulta preservando pendências e confirmação individual. Atualizar o Apps Script com despesas/Codigo.gs.txt (protocolo 6), mantendo a implantação atual. Depois usar Configurações → Locais/Categorias → Sincronizar cadastros em cada aparelho. Cadastros anteriores são aproveitados; backup inclui suas alterações pendentes. Testes adicionais: node tests/despesas/catalog-server.cjs e node tests/despesas/catalogs.mjs.


## 22/12/2026 — Menu APP's e organização da planilha (preparado)

- Incluído Início → APP's → Despesas nos menus de computador e celular das páginas que já têm navegação Início, com caminhos relativos corretos nas subpastas blog/products. Reutiliza submenus do Nicepage, com cores e foco de teclado em menu-apps.css.
- Alteração preparada em branch separada; main e publicação de produção aguardam autorização explícita. Não confundir commit da branch com publicação no domínio. Estrutura HTML e caminhos conferidos; teste visual não concluído porque o Chromium disponível não tem binário executável neste ambiente.
- Proprietário confirmou funcionamento da sincronização após substituir e implantar Código.gs; confirmou também despesas presente no GitHub e na pasta Windows oficial após Pull pelo GitHub Desktop. Alterações locais antigas continuam guardadas em stash, sem restauração/descarte nesta sessão.
- A planilha operacional permanece no Google Sheets. Arquivo Excel na pasta pública serviria para download, não como receptor de sincronização. Recomendação: disponibilizar um modelo vazio copiável para outros usuários e documentar a conexão; criação automática depende de decisão posterior, ainda não implementada. Não publicar planilha pessoal, chave ou dados do grupo.


### Publicação autorizada — menu APP's (22/12/2026)

Proprietário autorizou publicar a alteração preparada em 15a6fcc. Envio pela main → Cloudflare Pages; conferir check do commit enviado para confirmar a conclusão. Menu Início → APP's → Despesas incluído nas navegações desktop/móvel. Estrutura e caminhos verificados; conferência visual permanece pendente. Planilha e receptor existentes preservados, sem criação automática ou modelo público nesta etapa.
