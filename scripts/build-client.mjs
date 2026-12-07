import { build } from 'esbuild';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));

await build({
  entryPoints: [join(ROOT, 'src/client/entry.js')],
  outfile: join(ROOT, 'client.js'),
  bundle: true,
  format: 'iife',
  target: ['es2022'],
  charset: 'utf8',
  legalComments: 'none',
  logLevel: 'info',
});
