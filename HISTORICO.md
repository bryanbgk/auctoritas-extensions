# Histórico — catálogo de extensões

A entrada mais recente fica no topo.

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
