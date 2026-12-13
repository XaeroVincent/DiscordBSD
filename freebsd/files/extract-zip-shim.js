import { execFile } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

export async function extract(zipPath, opts) {
  if (!opts || typeof opts.dir !== 'string') {
    throw new TypeError('extract: opts.dir is required');
  }
  const dir = path.resolve(opts.dir);
  mkdirSync(dir, { recursive: true });
  await new Promise((resolve, reject) => {
    execFile('/usr/bin/tar', ['-xpf', zipPath, '-C', dir], (err) =>
      err ? reject(err) : resolve());
  });
}

export default extract;
