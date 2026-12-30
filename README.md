# Urban Studio · Fase 1

Landing informativa de la barbería Urban Studio, diseñada con su identidad Urban Premium, cian/violeta/magenta, fotografía de trabajos reales y guía visual para llegar al segundo piso. Implementada en Astro con TypeScript, CSS y JavaScript mínimo.

## Requisitos

- Node.js 24 LTS (ver `.nvmrc`)
- npm 11 o compatible
- Git para publicar en GitHub

## Ejecutar localmente

```bash
npm ci
npm run dev
```

Abre la URL que Astro muestra en la terminal (normalmente http://localhost:4321).

## Validar y compilar

```bash
npm run check
npm run build
npm test
npm run preview
```

`npm run test:pages` ejecuta dos compilaciones y valida los enlaces y recursos tanto en la raíz local como en la ruta simulada `/urban-studio/`. La carpeta generada `dist/` no se sube al repositorio; GitHub Actions la compila.

## Publicar en GitHub Pages

1. Crea un repositorio vacío en GitHub, por ejemplo `urban-studio`. No añadas un README ni .gitignore en GitHub si ya usas esta carpeta.
2. En el nuevo repositorio, ve a **Settings → Pages → Build and deployment → Source → GitHub Actions** y selecciona esa opción **antes de subir el proyecto**.
3. Abre Git Bash en la raíz del proyecto (donde está `package.json`), e inicializa Git:

```bash
git init
git add .
git commit -m "feat: initial Urban Studio landing with Astro"
git branch -M main
git remote add origin https://github.com/Rf0-D/urban-studio.git
git push -u origin main
```

Sustituye la URL si tu repositorio tiene otro nombre o propietario.

4. En **Actions** revisa el flujo **Deploy Urban Studio to GitHub Pages**.
5. Cuando termine correctamente, la URL esperada para ese ejemplo es `https://rf0-d.github.io/urban-studio/`. GitHub mostrará la URL real en Settings → Pages.

El workflow `.github/workflows/deploy.yml` incluye el build, validaciones y despliegue automático en push a `main`. No requiere secretos adicionales. Astro utiliza automáticamente el propietario y nombre de repositorio desde `GITHUB_REPOSITORY`, y las imágenes, fuentes y scripts respetan la ruta base de Pages. Si el repositorio se llama `usuario.github.io`, publica en la raíz.

Si configuras un dominio personalizado, ajusta `SITE_URL` y `BASE_PATH` (por ejemplo `BASE_PATH=/`) durante el build. Para reproducir el caso de Pages localmente utiliza `npm run test:pages`. Después de ese comando, la última compilación de `dist/` tiene base `/urban-studio/`.

## Estructura y edición

- `src/pages/index.astro`: composición de las secciones.
- `src/layouts/BaseLayout.astro`: metadatos y HTML base.
- `src/components/`: Header, Hero, Services, Pricing, Gallery, Location, Contact y Footer.
- `src/data/studio.ts`: datos comerciales, precios, promociones y galería. `firstCut.active` permite deshabilitar la promoción.
- `src/lib/site.ts`: rutas de recursos, formato CLP y enlaces de WhatsApp/Google Maps.
- `src/styles/global.css`: sistema visual y responsive.
- `src/styles/assets/fonts/`: fuentes locales y licencias OFL.
- `src/scripts/site.ts`: menú móvil y ampliación de fotografías.
- `public/assets/`: logo, imágenes reales extraídas de referencias, mapa y guía de entrada.
- `tests/pages.test.mjs`: pruebas estáticas de contenido, enlaces y archivos.
- `.github/workflows/deploy.yml`: CI/CD GitHub Pages.

## Alcance y notas

La fase 1 **no incluye backend, cuentas, base de datos ni reservas automáticas**. Los botones del contenido abren WhatsApp con mensajes preparados; el header es informativo con el icono Instagram de la marca. La segunda fase deberá integrar un flujo real de disponibilidad y confirmación.

Los precios y promociones fueron extraídos de las capturas proporcionadas, por lo que el propietario debe confirmar su vigencia. Sustituir las imágenes y el logo recortados de capturas por originales de mayor resolución y confirmar los derechos de publicación antes de lanzar el sitio públicamente. La ubicación y guía visual se basan en el material facilitado.

Documentación oficial: https://docs.astro.build/es/guides/deploy/github/
