import fs from 'node:fs/promises';
import path from 'node:path';
import pack from '../package.json';

const root = path.join(import.meta.dirname, '..');
const outdir = path.join(root, 'dist');

const banner = `/**
 * @name ${pack.name}
 * @version ${pack.version}
 * @author ${pack.author.name}
 * @license ${pack.license}
 * @see ${pack.repository.url}
 */`;

console.log('Cleaning dist directory...');

await fs.rm(outdir, { recursive: true, force: true});
await fs.mkdir(outdir, { recursive: true });

console.log('Adding banner to source...');

const source = Bun.file(path.join(root, 'src/index.ts'));
const content = await source.text();

await Bun.write(
  path.join(outdir, 'index.ts'),
  `${banner}\n\n${content}`
);

console.log('Building Dye...');

const result = await Bun.build({
  entrypoints: [path.join(root, 'src/index.ts')],
  outdir,
  target: 'node',
  format: 'esm',
  dts: true,
  banner,
  external: ['ansi'],
});

if (!result.success) {
  console.error('\nBuild failed:\n');
  for (const log of result.logs) console.error(log);
  process.exit(1);
}

console.log('\n  Build completed successfully!  \n');

for (const output of result.outputs) {
  console.log(`→ ${path.relative(root, output.path)}`);
}