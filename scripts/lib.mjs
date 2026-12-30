import { createHash } from 'node:crypto';

export const ID_RE = /^[a-z0-9][a-z0-9.-]{1,63}$/;
export const REPO_RE = /^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+)$/;
export const SHA_RE = /^[0-9a-f]{40}$/;
export const HASH_RE = /^[0-9a-f]{64}$/;
export const SEMVER_RE = /^\d+\.\d+\.\d+$/;
export const PATH_RE = /^(?!\/)(?!.*\.\.)[\w./-]+$/;

export function rawUrl(repo, ref, path) {
  const m = REPO_RE.exec(repo);
  if (!m) throw new Error(`repo inválido: ${repo}`);
  return `https://raw.githubusercontent.com/${m[1]}/${m[2]}/${ref}/${path}`;
}

export async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} em ${url}`);
  return res.text();
}

export const sha256 = (text) => createHash('sha256').update(text, 'utf8').digest('hex');
