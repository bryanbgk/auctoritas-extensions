# Histórico — catálogo de extensões

A entrada mais recente fica no topo.

---

## 2026-12-31 · Controle financeiro 1.2.0

**Solicitação**: publicar a versão 1.2.0, com edição de transações e repetições,
resumo do mês e histórico agrupado por mês.

**Decisões**
- O `ref` aponta para o merge do PR #4 na `main` da extensão.
- As versões 1.1.0 e 1.0.0 continuam na lista. O app instala a mais nova
  compatível.

**Alterações**: `extensions.json`.

---

## 2026-12-31 · Controle financeiro 1.1.0

**Solicitação**: publicar a versão 1.1.0, com parcelamento, repetição mensal e
histórico em ordem de data.

**Decisões**
- O `ref` aponta para o merge do PR #3 na `main` da extensão.
- A 1.0.0 continua na lista. O app instala a mais nova compatível.
- As `notes` avisam que transações com data futura deixam de contar no valor
  atual até a data chegar, porque isso muda o valor de quem já tem alguma.

**Alterações**: `extensions.json`.

---

## 2026-12-30 · Controle financeiro 1.0.0

**Solicitação**: listar a extensão Controle financeiro, movida do app para
[auctoritas-ext-financial-control](https://github.com/BrittosMonteiro/auctoritas-ext-financial-control).

**Decisões**
- O id é `financas`, diferente do nome do repositório, para manter os dados de
  quem testou a versão interna.
- Requer o app 0.5.0 (`homeCard`). O catálogo não tem campo de versão mínima do
  app, então isso está em `notes`, e a própria extensão avisa em apps antigos.
- O `ref` aponta para o commit da branch `feature/extensao-financas` da
  extensão, que continua válido com merge commit.

**Alterações**: `extensions.json`.

---

## 2026-12-30 · Catálogo inicial

**Solicitação**: ter uma lista oficial das extensões aprovadas pelo usuário,
dele ou de terceiros, com o endereço do repositório de cada uma. A lista é
feita por código (nada cadastrável no app) e fica num repositório separado,
para não gerar build do app a cada mudança.

**Decisões**
- `extensions.json` na `main`, lido pelo app via `raw.githubusercontent.com`.
- Cada versão é fixada por **commit** e **SHA-256** dos arquivos: o app só
  instala se bater. Assim a aprovação vale para um código exato.
- `scripts/validate.mjs` confere formato, hashes e o `extension.json` de cada
  versão no GitHub. Roda no CI em todo PR e push.
- `scripts/version-block.mjs` gera o bloco de uma versão direto do GitHub,
  para o revisor não depender dos hashes enviados.

**Alterações**: `extensions.json` (com Kanban 1.0.0), `schema.json`,
`scripts/`, workflow `validate.yml`, `README.md`, `CLAUDE.md`, `AGENTS.md`.

**Pendente**: o `ref` do Kanban aponta para o commit da branch
`feature/extensao-kanban` do repositório da extensão. Depois do merge dela,
atualizar para o commit da `main` (os hashes continuam iguais se o `dist/`
não mudar).
