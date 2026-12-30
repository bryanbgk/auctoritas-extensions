# AGENTS.md

As instruções estão em [CLAUDE.md](CLAUDE.md). Resumo:

- Nunca commite na `main`: use `feature/xxxx` ou `fix/xxxx` e abra um Pull
  Request. Só o usuário faz o merge.
- `ref` = SHA completo do commit, e hashes gerados por
  `scripts/version-block.mjs`.
- Rode `node scripts/validate.mjs` antes do PR e registre em `HISTORICO.md`.
