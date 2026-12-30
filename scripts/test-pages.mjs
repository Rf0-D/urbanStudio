import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
const astro = resolve('node_modules/astro/bin/astro.mjs');
function run(args, options) {
  const result = spawnSync(process.execPath, args, { stdio: 'inherit', ...options });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
// Primero se valida el caso local, luego el caso de un repositorio GitHub Pages.
for (const repository of ['', 'Rf0-D/urban-studio']) {
  const env = { ...process.env, GITHUB_REPOSITORY: repository, ASTRO_TELEMETRY_DISABLED: '1' };
  delete env.BASE_PATH;
  delete env.SITE_URL;
  console.log('\nValidando ' + (repository || 'ruta raíz local'));
  run([astro, 'build'], { env });
  run(['--test', 'tests/pages.test.mjs'], { env });
}
