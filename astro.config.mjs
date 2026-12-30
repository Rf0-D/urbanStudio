import { defineConfig } from 'astro/config';

// GitHub Actions proporciona el propietario y nombre del repositorio.
// También se puede indicar SITE_URL y BASE_PATH para un dominio personalizado.
const [owner, repository] = (process.env.GITHUB_REPOSITORY || '').split('/');
const isRootRepository = !!owner && repository?.toLowerCase() === owner.toLowerCase() + '.github.io';
const pagesBase = owner && repository && !isRootRepository ? '/' + repository : '/';

export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || (owner ? 'https://' + owner.toLowerCase() + '.github.io' : 'https://rf0-d.github.io'),
  base: process.env.BASE_PATH ?? pagesBase,
  trailingSlash: 'always',
});
