// Which build is running: the git commit this site was built from.
// Vercel sets VERCEL_GIT_COMMIT_SHA at build time; elsewhere (local builds)
// we ask git. Runs at build time only, so nothing ships to the browser but
// the final 7-character hash.

import { execSync } from 'node:child_process';

export const REPOSITORY_URL = 'https://github.com/jadeallencook/jadeallencook';

export interface BuildInfo {
  /** Short commit hash, or null when no commit can be found. */
  commit: string | null;
  commitUrl: string | null;
}

function readSha(): string | undefined {
  const fromHost = process.env.VERCEL_GIT_COMMIT_SHA;
  if (fromHost) return fromHost;
  try {
    return execSync('git rev-parse HEAD', {
      stdio: ['ignore', 'pipe', 'ignore'],
    }).toString();
  } catch {
    return undefined;
  }
}

export function buildInfo(commitSha: string | undefined): BuildInfo {
  const sha = commitSha?.trim().toLowerCase();
  const valid = !!sha && /^[0-9a-f]{7,40}$/.test(sha);
  return {
    commit: valid ? sha.slice(0, 7) : null,
    commitUrl: valid ? `${REPOSITORY_URL}/commit/${sha}` : null,
  };
}

export const currentBuild = (): BuildInfo => buildInfo(readSha());
