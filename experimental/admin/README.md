# Laboratório editorial — 005/2026

**Somente experimental.** Não existe autenticação, publicação, servidor de escrita ou armazenamento persistente. O repositório é público; não use material confidencial. O ramo main permanece intacto.

## Usar sem IA
No GitHub, selecione o ramo experimental-admin-004, Code > Download ZIP, extraia e abra experimental/admin/index.html. Os scripts locais funcionam sem serviços externos. Se o navegador restringir arquivos locais, execute python -m http.server 8000 na raiz extraída e abra http://localhost:8000/experimental/admin/.

Selecione uma coleção, pesquise e escolha um registro. Edite os campos comuns, salve o rascunho na sessão e use Salvar cópia do acervo. Não é preciso manipular JSON. É possível exportar e importar tanto o conjunto integral quanto um registro individual. A importação individual exige confirmação, salva como rascunho e rejeita duplicatas ou versões de origem incompatíveis. Para continuar outra sessão, importe o conjunto salvo. Antes de fechar, exporte as alterações. Não confunda rascunho com publicação. Restaurar base elimina rascunhos da sessão, não arquivos do repositório.

## Origem
Commit b285b924604553e7bcefa1cf4a6b4f5c5a064d77. Extração das estruturas realmente usadas pelo portal: catalog(), documentedLexicon, GHC_ANALYTICAL.rows, entries. 188 bibliográficos, 111 verbetes, 29 referências analíticas, 11 fichas enciclopédicas. Todos os campos originais são preservados em raw; metadados do índice também. IDs locais de migração não substituem os identificadores originais. Os campos posicionais do léxico variam entre registros; os metadados adicionais não exibidos são preservados automaticamente. Não há revisão acadêmica automática das fontes ou deduplicação semântica.

## Testes executados nesta etapa
- paridade de todas as coleções
- contagens 188/111/29/11
- JSON roundtrip
- busca bilíngue e sem acento
- edição sem alterar origem
- inclusão
- duplicata rejeitada
- registro inválido rejeitado
- importação com ID duplicado rejeitada
- schema incompatível rejeitado
- Sintaxe do JavaScript de interface e snapshot validada.
- Fluxos de interface simulados em JavaScript com DOM simplificado: listagem inicial; pesquisa na interface; JSON sincronizado; edição simulada salva; exportação individual simulada; importação individual simulada; exportação total simulada; restauração simulada.
Testes em navegador real, responsividade, gravação efetiva de arquivos no dispositivo, segurança e publicação ainda não executados. Validação estrutural não garante precisão acadêmica.

## Próximas etapas (nova autorização)
Validar UI real com dados de teste. Definir integração OAuth GitHub/Decap ou alternativa equivalente, identidade do diretor, endpoints de escrita autorizados, proteção de previews, dados privados fora do repositório público e cache administrativo excluído. Integrar dados ao portal somente após testes de paridade de busca, referências, links, idiomas e revisão editorial. Nunca armazenar senha ou token no HTML.

## Recuperação
O manifesto 004 permanece disponível. A cópia externa integral continua pendente; baixe a versão fixa https://github.com/teologando120-glitch/INSTITUTO-DE-ESTUDOS-GORDON-H.-CLARK/archive/b285b924604553e7bcefa1cf4a6b4f5c5a064d77.zip e guarde fora do GitHub. Para histórico completo: git clone --mirror https://github.com/teologando120-glitch/INSTITUTO-DE-ESTUDOS-GORDON-H.-CLARK.git IEGHC.git; git -C IEGHC.git bundle create ../IEGHC-repositorio.bundle --all. Verifique o bundle antes de confiar nele.

## Revisão de usabilidade — autorização direta do diretor, 01/12/2026
A interface não requer códigos ou edição JSON. Chaves bibliográficas e identificadores de fichas novos são gerados automaticamente; identificadores existentes permanecem estáveis. Tipos de registro e classificação do índice são menus em português. Anos, edições, links e notas são linhas de formulário com botões Adicionar/Remover. Campos obrigatórios têm asterisco. Metadados não exibidos permanecem no registro original. A função de duplicidade compara títulos normalizados e autoria, não substitui curadoria bibliográfica. Para continuar uma sessão, use Salvar cópia do acervo e Abrir cópia salva. Arquivo interno continua JSON, sem exigir edição manual. Nenhuma publicação, autenticação ou persistência automática foi adicionada.

Testes desta revisão:
- base íntegra
- chave automática e ano
- chave original preservada
- duplicata mesmo autor e título rejeitada
- identificador de enciclopédia automático
- identificadores novos distintos
- nenhum campo técnico na interface
- base original continua sem rascunhos
Sintaxe JS validada. Teste em navegador real da revisão ainda pendente.

Verificação complementar: os 339 registros passam pela geração/preservação de identificadores sem alteração de seus dados originais. Testes simulados de interface: 188 registros na lista; sem campo chave e menu de tipos; cadastro e geração automática pela interface; link sem JSON; formulário preserva primeiro registro library; formulário preserva primeiro registro lexicon; formulário preserva primeiro registro index; formulário preserva primeiro registro encyclopedia; preserva metadados de verbete extenso; ficha sem código manual; exportação integral válida; reimportação válida.
