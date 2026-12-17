import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';

// Node >=22.13 supplies WebSocket and fetch. Select web exports to avoid ws native addons.
const { metafile } = await build({
  stdin: {
    contents: `export { createClient } from '@libsql/client/web';
               export { createTianaFetch } from '@tianacloud/serverless';`,
    resolveDir: process.cwd(),
  },
  outfile: 'dist/sdk.js',
  platform: 'browser',
  target: 'es2022',
  format: 'esm',
  bundle: true,
  metafile: true,
  legalComments: 'eof',
});
if (Object.values(metafile.outputs).some(output => output.imports.length)) {
  throw new Error('The host SDK must have no external imports');
}

const license = name => readFile('node_modules/' + name, 'utf8');
await writeFile('dist/THIRD-PARTY.txt', [
  '@tianacloud/serverless (bundled) — Apache-2.0, see LICENSE',
  '@libsql/client, @libsql/core, @libsql/isomorphic-ws, @libsql/hrana-client (MIT)',
  await license('@libsql/hrana-client/LICENSE'),
  'js-base64',
  await license('js-base64/LICENSE.md'),
  `promise-limit (ISC)
Copyright (c) Tim Macfarlane

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.`,
].join('\n\n'));
