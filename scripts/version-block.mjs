// Calcula, direto do GitHub, o bloco de versão para o extensions.json.
// Use para revisar/aprovar uma extensão sem confiar nos hashes enviados.
//   node scripts/version-block.mjs https://github.com/<dono>/<repo> <commit-sha>
import { fetchText, rawUrl, REPO_RE, SHA_RE, sha256 } from './lib.mjs';

const [repo, ref] = process.argv.slice(2);
if (!REPO_RE.test(repo ?? '') || !SHA_RE.test(ref ?? '')) {
  console.error('Uso: node scripts/version-block.mjs https://github.com/<dono>/<repo> <sha-do-commit-40-caracteres>');
  process.exit(1);
}
const meta = JSON.parse(await fetchText(rawUrl(repo, ref, 'extension.json')));
const manifest = JSON.parse(await fetchText(rawUrl(repo, ref, 'dist/manifest.json')));
const main = `dist/${manifest.main}`;
const style = manifest.style ? `dist/${manifest.style}` : null;
const block = {
  version: meta.version,
  apiVersion: meta.apiVersion,
  ref,
  main,
  ...(style ? { style } : {}),
  sha256: {
    main: sha256(await fetchText(rawUrl(repo, ref, main))),
    ...(style ? { style: sha256(await fetchText(rawUrl(repo, ref, style))) } : {}),
  },
  releasedAt: new Date().toISOString().slice(0, 10),
};
console.log(`Extensão: ${meta.id} — ${meta.name}\n`);
console.log(JSON.stringify(block, null, 2));
