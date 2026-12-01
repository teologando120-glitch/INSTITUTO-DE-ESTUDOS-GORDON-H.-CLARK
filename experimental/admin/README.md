# Laboratório administrativo IEGHC — autorização 004/2026

**Estado:** protótipo estático, não autenticado, sem publicação editorial. Não use dados privados. O repositório é público; a hospedagem pode gerar previews automaticamente. `noindex` não é controle de acesso. Nenhuma alteração deve ser incorporada a main sem nova autorização.

## Base preservada
Commit: b285b924604553e7bcefa1cf4a6b4f5c5a064d77
Árvore: f45dc2b0f71d29ed24149a6fcc3e8c1a35ac7b6b
Inventário: 30 arquivos em manifest.json. O commit inclui todo o conteúdo rastreado da versão de produção. Não é uma cópia independente; a exportação ZIP e o backup Git externo são etapas distintas.

## Abrir e testar localmente
1. No GitHub, escolha o ramo experimental-admin-004, Code > Download ZIP; extraia.
2. Abra experimental/admin/index.html no navegador. O protótipo não usa dependências externas nem envia dados.
3. Preencha uma ficha fictícia, valide, exporte JSON e confira seu conteúdo. Edite um campo: a exportação fica desativada até nova validação.
4. Teste campos obrigatórios e URL HTTPS. O protótipo não confere fontes academicamente.
5. Não insira registros reais, dados financeiros, credenciais ou material inédito.

## Próxima implantação (não autorizada nesta etapa)
- Migrar catálogo, léxico e índice para dados estruturados versionados; validar paridade dos registros, idiomas, fontes, IDs, ligações e busca.
- Definir Decap CMS e OAuth GitHub com serviço de autenticação real, segredos somente no servidor e acesso limitado ao administrador. Não usar senha no HTML.
- Manter rascunhos confidenciais fora do repositório público; avaliar repositório privado e proteção de previews antes de material real.
- Proteger endpoints de escrita, evitar cache PWA para /admin e APIs, validar autorização no servidor e testar logout e recuperação.
- Revisar a configuração do Cloudflare para impedir publicação não autorizada, incluindo previews. Só promover produção após autorização específica.
- Manter o formulário de finanças separado; comprovantes ficam no Drive privado.

## Backup e recuperação sem IA
Baixe o ZIP do commit fixo: https://github.com/teologando120-glitch/INSTITUTO-DE-ESTUDOS-GORDON-H.-CLARK/archive/b285b924604553e7bcefa1cf4a6b4f5c5a064d77.zip
Isso preserva os arquivos rastreados, não o histórico completo. Para histórico completo e refs, use Git instalado em seu computador:
```powershell
git clone --mirror https://github.com/teologando120-glitch/INSTITUTO-DE-ESTUDOS-GORDON-H.-CLARK.git IEGHC.git
git -C IEGHC.git fsck --full
git -C IEGHC.git bundle create ../IEGHC-repositorio.bundle --all
git -C IEGHC.git bundle verify ../IEGHC-repositorio.bundle
```
Guarde ZIP e bundle em Drive institucional privado e cópia local externa. Valide restauração em diretório novo: `git clone IEGHC-repositorio.bundle IEGHC-restaurado`. O bundle não contém configurações privadas do Cloudflare, contas ou credenciais. Não restaure produção automaticamente.
