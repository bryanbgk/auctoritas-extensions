# Instruções para agentes — catálogo de extensões do Auctoritas

Este repositório só guarda **a lista de extensões aprovadas**
(`extensions.json`), lida pelo app Auctoritas. O código das extensões fica nos
repositórios delas. Idioma: **português do Brasil**.

## Fluxo obrigatório: branch + Pull Request

- **Nunca commite direto na `main`**: o app lê a `main` na hora, então um
  commit errado aparece para todos os usuários.
- Crie a branch a partir da `main`: `feature/xxxx` (extensão ou versão nova)
  ou `fix/xxxx` (correção).
- Abra um PR para a `main`. **Só o usuário aprova e faz o merge.**
- Se não der para abrir o PR, passe o link
  `https://github.com/bryanbgk/auctoritas-extensions/compare/main...<branch>`.

## Regras

- Cada versão aponta para um **commit completo** (`ref`, 40 caracteres) com os
  **SHA-256** dos arquivos. Nunca use nome de branch ou tag em `ref`.
- Gere o bloco com `node scripts/version-block.mjs <repo> <sha>`. Não copie
  hashes sem conferir.
- Rode `node scripts/validate.mjs` antes de abrir o PR. O CI roda de novo.
- Mudança no **formato** do arquivo (campos novos ou removidos) exige mudança
  correspondente no app (`src/extensions/external/catalog.ts` no repositório
  `auctoritas`). Combine com o usuário antes.
- Registre cada alteração no topo de `HISTORICO.md`.
