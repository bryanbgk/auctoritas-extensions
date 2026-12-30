# Catálogo oficial de extensões do Auctoritas

Lista, **mantida por código**, das extensões aprovadas para o app
[Auctoritas](https://github.com/bryanbgk/auctoritas). O app lê o arquivo
`extensions.json` deste repositório e mostra as extensões em
**Configurações → Extensões → Catálogo oficial**.

- As extensões ficam **nos repositórios delas** (de qualquer pessoa). Aqui só
  fica o endereço e a versão aprovada.
- Atualizar este catálogo **não gera build nem versão nova do app**.
- O app lê sempre a branch `main`:
  `https://raw.githubusercontent.com/bryanbgk/auctoritas-extensions/main/extensions.json`.

## Como a aprovação protege o usuário

Cada versão aprovada aponta para um **commit fixo** (`ref`) do repositório
da extensão e guarda o **SHA-256** dos arquivos. O app baixa os arquivos
daquele commit e **só instala se os hashes baterem**. Se o autor mudar o
código depois, nada muda para quem instala pelo catálogo até uma nova versão
ser aprovada aqui.

## Formato da entrada

```json
{
  "id": "kanban",
  "name": "Kanban e recorrência",
  "description": "Uma frase sobre o que faz.",
  "author": "bryanbgk",
  "repo": "https://github.com/bryanbgk/auctoritas-ext-kanban",
  "versions": [
    {
      "version": "1.0.0",
      "apiVersion": 1,
      "ref": "<sha completo do commit>",
      "main": "dist/extension.js",
      "style": "dist/extension.css",
      "sha256": { "main": "<sha256 do js>", "style": "<sha256 do css>" },
      "releasedAt": "2026-12-30",
      "notes": "O que mudou."
    }
  ]
}
```

- `id` igual ao `extension.json` da extensão. `repo` precisa ser do GitHub.
- Versões antigas podem ficar na lista. O app instala a **mais nova
  compatível** com a `apiVersion` dele.
- Formato completo: `schema.json`.

## Propor uma extensão ou versão nova

1. Na extensão: faça o build (`dist/` commitado) e envie para o GitHub.
2. Aqui: crie uma branch `feature/<id-da-extensao>` (ou `fix/...`).
3. Gere o bloco direto do GitHub e cole em `versions`:
   ```bash
   node scripts/version-block.mjs https://github.com/<dono>/<repo> <sha-do-commit>
   ```
4. Rode `node scripts/validate.mjs` e abra o Pull Request. O CI confere de novo.

## Checklist de quem aprova

- [ ] Ler o código-fonte da extensão **no commit** (`ref`) indicado.
- [ ] Conferir o `dist/extension.js` (não é minificado, dá para ler).
- [ ] A extensão usa só a API do app (`ctx`): sem `fetch`, sem
      `localStorage` e sem acesso a dados de outras extensões.
- [ ] CSS só com classes `.ext-<id>-*`.
- [ ] Rodar `node scripts/version-block.mjs` e conferir que bate com o PR.
- [ ] CI verde.

Como criar uma extensão: `docs/EXTENSOES.md` no
[repositório do app](https://github.com/bryanbgk/auctoritas). Exemplo
completo: [auctoritas-ext-kanban](https://github.com/bryanbgk/auctoritas-ext-kanban).
