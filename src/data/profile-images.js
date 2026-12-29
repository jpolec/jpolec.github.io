import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

// Keep the published paths stable and invalidate caches when an image changes.
function versionedPath(file) {
  const bytes = readFileSync('public/' + file);
  const version = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
  return `/${file}?v=${version}`;
}

export const portraitPath = versionedPath('jakub-polec-seated.webp');
export const shareCardPath = versionedPath('og-ai-deployment.png');
