// Valida extensions.json.
//   node scripts/validate.mjs            → formato + confere no GitHub (hashes e extension.json)
//   node scripts/validate.mjs --offline  → só o formato
import { readFileSync } from 'node:fs';
import { fetchText, HASH_RE, ID_RE, PATH_RE, rawUrl, REPO_RE, SEMVER_RE, SHA_RE, sha256 } from './lib.mjs';

const offline = process.argv.includes('--offline');
const errors = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);

const catalog = JSON.parse(readFileSync('extensions.json', 'utf8'));
if (catalog.schemaVersion !== 1) err('raiz', 'schemaVersion deve ser 1');
if (!Array.isArray(catalog.extensions)) err('raiz', '"extensions" deve ser uma lista');

const ids = new Set();
for (const [i, e] of (catalog.extensions ?? []).entries()) {
  const at = `extensions[${i}] (${e?.id ?? '?'})`;
  if (!ID_RE.test(e?.id ?? '')) err(at, 'id inválido');
  if (ids.has(e.id)) err(at, 'id repetido');
  ids.add(e.id);
  for (const f of ['name', 'description', 'author']) if (!e[f]) err(at, `falta "${f}"`);
  if (!REPO_RE.test(e.repo ?? '')) err(at, 'repo deve ser https://github.com/<dono>/<repo>');
  if (!Array.isArray(e.versions) || !e.versions.length) err(at, 'precisa de ao menos uma versão');
  const versions = new Set();
  for (const v of e.versions ?? []) {
    const vat = `${at} v${v.version}`;
    if (!SEMVER_RE.test(v.version ?? '')) err(vat, 'version deve ser X.Y.Z');
    if (versions.has(v.version)) err(vat, 'versão repetida');
    versions.add(v.version);
    if (!Number.isInteger(v.apiVersion) || v.apiVersion < 1) err(vat, 'apiVersion inválido');
    if (!SHA_RE.test(v.ref ?? '')) err(vat, 'ref deve ser o SHA completo (40 caracteres) de um commit');
    if (!PATH_RE.test(v.main ?? '')) err(vat, 'main inválido');
    if (v.style && !PATH_RE.test(v.style)) err(vat, 'style inválido');
    if (!HASH_RE.test(v.sha256?.main ?? '')) err(vat, 'sha256.main inválido');
    if (v.style && !HASH_RE.test(v.sha256?.style ?? '')) err(vat, 'sha256.style faltando ou inválido');
    if (!v.style && v.sha256?.style) err(vat, 'sha256.style sem "style"');
  }
}

if (!offline && !errors.length) {
  for (const e of catalog.extensions) {
    for (const v of e.versions) {
      const vat = `${e.id} v${v.version}`;
      try {
        const meta = JSON.parse(await fetchText(rawUrl(e.repo, v.ref, 'extension.json')));
        if (meta.id !== e.id) err(vat, `extension.json tem id "${meta.id}"`);
        if (meta.version !== v.version) err(vat, `extension.json tem versão ${meta.version}`);
        if (meta.apiVersion !== v.apiVersion) err(vat, `extension.json tem apiVersion ${meta.apiVersion}`);
        const main = await fetchText(rawUrl(e.repo, v.ref, v.main));
        if (sha256(main) !== v.sha256.main) err(vat, `sha256 do ${v.main} não confere (${sha256(main)})`);
        if (v.style) {
          const css = await fetchText(rawUrl(e.repo, v.ref, v.style));
          if (sha256(css) !== v.sha256.style) err(vat, `sha256 do ${v.style} não confere (${sha256(css)})`);
        }
        console.log(`ok  ${vat}`);
      } catch (ex) {
        err(vat, ex.message);
      }
    }
  }
}

if (errors.length) {
  console.error('\nCatálogo inválido:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log(`\nCatálogo válido: ${catalog.extensions.length} extensão(ões)${offline ? ' (sem conferir no GitHub)' : ''}.`);
