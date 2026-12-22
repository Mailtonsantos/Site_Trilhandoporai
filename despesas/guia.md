# Guia de utilização — Despesas Patagônia 2027

Versão 24 · Atualizado em 22/12/2026

Aplicativo: <https://trilhandoporai.com/despesas/>

## 1. Primeiro acesso

1. Abra o aplicativo com internet. No computador, use o mesmo perfil do navegador em que pretende lançar suas despesas.
2. A janela **Configurações → Geral** abre se ainda não houver identificação. Informe seu nome e e-mail e clique em **Continuar com esta identificação**.
3. Sua identificação acompanha os novos lançamentos. Ela é informada por você: não representa um login Google nem valida o e-mail.
4. Aguarde **Pronto para abrir offline**. No celular, use a opção do navegador para adicionar o app à tela inicial.
5. Para abrir novamente as preferências, use o botão **Configurações**, no início da página.

Cada perfil do navegador e cada celular mantém seus próprios dados locais, conexão e fila de envio. O endereço antigo do ChatGPT Sites é outro armazenamento.

## 2. Conectar à planilha

1. Abra **Configurações → Geral → Conectar à planilha**.
2. Informe a URL fornecida pelo responsável, terminada em **/exec**, e a mesma chave de sincronização configurada no Apps Script.
3. Clique em **Salvar conexão neste aparelho**.
4. Clique em **Testar conexão**. O teste consulta o receptor e o histórico sem criar ou alterar despesas. O resultado deve confirmar a leitura.
5. Se alterou os campos durante um teste, salve a conexão: o teste sozinho não grava os campos.

Não gere outra chave para resolver uma falha comum. A chave não acompanha o backup. Configure essa conexão em cada aparelho. A gravação de **Local e Categoria nas colunas da planilha exige o receptor atualizado**; o passo a passo do responsável está no final deste guia.

## 3. Cadastrar Locais e Categorias

1. Entre em **Configurações → Locais**.
2. Digite um local, por exemplo **Puerto Natales**, e clique em **Adicionar**.
3. Cadastre os demais locais que pretende usar.
4. Entre na aba **Categorias** e adicione nomes como **Hospedagem**, **Transporte** ou **Alimentação**, conforme sua necessidade.
5. Use **Editar** para corrigir um nome e **Excluir** para retirar uma opção desse cadastro.

Essas listas ficam neste aparelho e funcionam offline. Para transferi-las a outro aparelho, exporte e importe um backup. Renomear ou excluir uma opção não altera automaticamente despesas já lançadas. Um nome antigo pode aparecer como **registro existente** ao editar a despesa correspondente. O cadastro aceita até 200 opções de até 120 caracteres por lista.

## 4. Registrar uma despesa

1. Feche Configurações e selecione **Local** e **Categoria** nas listas. Se ainda não tiver os dados, escolha **Não informado**.
2. Informe uma descrição clara.
3. Escolha a moeda: **ARS**, **CLP**, **R$** ou **US$**.
4. Informe o valor original nessa moeda. Exemplos: **125,50** ou **1.250,50**. Não converta o valor manualmente para reais nesse campo.
5. Confira a data, selecione o status e preencha observações se necessário.
6. Clique em **Guardar despesa no celular** — o botão também funciona no computador.
7. Aguarde a confirmação de que foi guardada no aparelho. Com internet e conexão configurada, o envio será tentado automaticamente.

**Comprado, Reservar e Reservado** indicam a situação da compra/reserva. **Pendente e Sincronizado** indicam o estado do envio. São informações diferentes. O status de compra/reserva continua registrado nas observações; ele não equivale à situação financeira **Pago** da planilha.

O cartão mostra a origem do cadastro, por exemplo **Windows · TPA-8F32C1A9**. O código identifica a instalação/perfil do navegador, não o número de série do equipamento. Consultar ou editar a despesa em outro aparelho não troca sua origem original. Registros antigos podem não ter origem.

## 5. Sincronizar e consultar

- **Sincronizar agora** envia as pendências deste aparelho à planilha. Só há confirmação de sucesso quando o receptor responde.
- **Conferir lançamentos → Atualizar da planilha** consulta os registros do grupo e mantém uma cópia offline. Essa consulta preserva correções locais ainda pendentes.
- Cadastre uma despesa em um aparelho. Nos demais, consulte a planilha; não crie manualmente a mesma despesa em cada aparelho.
- O contador inclui exclusões que ainda aguardam envio. Um lançamento que bloqueia a fila pode estar em **Mostrar → Excluídos**.

Se faltar internet, mantenha os dados no navegador e sincronize quando a conexão voltar. O envio com o app fechado não é garantido. O app precisa permanecer aberto ou ser reaberto.

## 6. Editar, excluir e restaurar

1. Na lista ou em **Conferir lançamentos**, use o ícone de lápis para editar.
2. Altere Local, Categoria ou outros campos e clique em **Salvar alterações**.
3. A correção é guardada localmente e enviada com o mesmo identificador do lançamento.
4. A lixeira registra uma exclusão: ela precisa ser sincronizada. Na planilha, o receptor marca **Cancelado** e zera o valor; não apaga fisicamente a linha.
5. Para conferir exclusões, abra **Conferir lançamentos → Mostrar → Excluídos**. Use **Restaurar** quando disponível.

Se outra pessoa ou uma alteração manual modificou a mesma linha, o receptor pode recusar uma correção conflitante. Exporte um backup e compare antes de resolver. Não altere os IDs para forçar o envio.

Se aparecer **Lançamento original não encontrado**, a linha pode ter sido removida manualmente da planilha. Se a exclusão foi intencional, use **Descartar pendência** no cartão. O descarte apenas arquiva a cópia deste aparelho e libera a fila, sem recriar a linha. Ele fica em Excluídos e no backup.

## 7. Valores em reais e cotações

O valor original e sua moeda ficam preservados. Despesas em moeda estrangeira podem receber conversão após o envio. Para datas futuras, a cotação histórica ainda não existe.

O ícone de atualização solicita a cotação atual como estimativa e pede confirmação. Ela pode substituir a conversão anterior na planilha. Confira o detalhe da cotação ao clicar no valor em reais. Não confunda uma estimativa com a cotação efetiva de um pagamento.

## 8. Backup e transferência de aparelho

1. Abra **Configurações → Geral → Backup do aparelho**.
2. Clique em **Exportar backup** e guarde o arquivo JSON fora deste aparelho.
3. O arquivo inclui as despesas locais, suas origens e os cadastros de Locais e Categorias. Nome, chave e URL da conexão não são incluídos.
4. No outro aparelho, informe seu perfil e configure a conexão.
5. Use **Importar backup** e escolha o JSON. IDs são preservados para evitar duplicação; os cadastros são combinados sem duplicar nomes iguais.

Importações conflitantes são recusadas para preservar o que já existe. O backup não é uma senha nem configura a conexão. Ele contém dados das despesas: guarde-o com cuidado. Antes de limpar dados do navegador ou trocar de perfil, exporte as pendências. Não use navegação anônima para manter o controle.

## 9. Reiniciar somente este aparelho

1. Abra **Configurações → Geral → Reiniciar despesas**.
2. Clique em **Reiniciar neste aparelho** e leia a confirmação.
3. Ao confirmar, o app arquiva uma cópia dos lançamentos locais e limpa a fila, o histórico consultado e o rascunho deste aparelho.
4. Nome, conexão, origem da instalação e cadastros de Locais e Categorias são mantidos.
5. Use **Backup anterior ao reinício** para exportar a última cópia arquivada quando houver registros.

**A planilha não é apagada por esse botão.** Ao consultar a planilha novamente, seus registros podem reaparecer. Para zerar o grupo inteiro, planeje uma limpeza separada com backup e todos os aparelhos fechados. Não importe um backup antigo se deseja continuar com o controle vazio.

A página separada usada em 22/12/2026 foi uma preparação única de migração; ela não é o botão de reinício recorrente desta janela.

## 10. Resolver mensagens comuns

| Mensagem | Próximo passo |
| --- | --- |
| Sem internet | Mantenha a despesa salva e tente quando a conexão voltar. |
| Conexão não configurada | Preencha e salve os dados em Configurações → Geral. |
| Chave inválida | Confira a mesma chave do receptor; não gere outra sem planejar a troca. |
| Sem resposta em 55 segundos | Teste a conexão; confira origem, acesso público da implantação e bloqueios do navegador. |
| Atualização necessária para Local e Categoria | O responsável deve publicar o Código.gs atualizado, conforme a seção seguinte. |
| Original não encontrado | Confira se a linha foi apagada da planilha; descarte localmente apenas se a exclusão foi intencional. |
| Revisão mais recente / conflito | Exporte backup e compare com a planilha antes de alterar o registro. |
| Linha sem fórmulas / intervalo cheio | O responsável deve reparar ou ampliar a estrutura da planilha e do receptor. |

Antes de pedir ajuda, anote a versão exibida no rodapé, o aparelho/perfil e a mensagem completa. Não compartilhe a chave em imagens.

## 11. Atualização única do Apps Script — responsável

Esta etapa permite gravar **Local na coluna B** e **Categoria na coluna D**. Não precisa ser repetida em cada aparelho.

1. Exporte um backup no aplicativo. A atualização não deve apagar os registros existentes.
2. Baixe [Codigo.gs.txt](./Codigo.gs.txt).
3. Na planilha **Roteiro Patagonia**, abra **Extensões → Apps Script** e selecione o projeto de sincronização já existente.
4. Guarde uma cópia do Código.gs atual. Substitua o conteúdo de **Código.gs** pelo arquivo completo e salve. Não coloque o código dentro de `myFunction`.
5. Preserve o serviço avançado **Sheets v4**, o ID da planilha e as propriedades existentes. **APP_ORIGIN** deve ser `https://trilhandoporai.com`, sem caminho e sem barra final. Mantenha a mesma **SYNC_KEY**.
6. Execute **verificarIntegracao** e confira a mensagem **Integração OK: Despesas 2027**. Essa função apenas lê a estrutura. Não execute doPost manualmente.
7. Use **Implantar → Gerenciar implantações → lápis → Nova versão → Implantar**, na implantação atual, mantendo a URL **/exec**. Preserve a execução como proprietário e o acesso público que já estavam configurados.
8. Atualize o app, confira **versão 24** e use **Configurações → Geral → Testar conexão**.
9. Cadastre uma despesa, sincronize e confira Local e Categoria nas colunas B e D. Depois consulte em outro aparelho para confirmar a leitura.

O receptor novo também aceita clientes antigos sem apagar Local/Categoria ausentes no pedido. O app guarda despesas offline; quando detecta o receptor antigo, mantém o envio pendente em vez de confirmar um envio que perderia os novos campos. A atualização do código na conta Google e o teste de envio real ainda devem ser concluídos pelo responsável.
