import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { load } from 'cheerio';

const html = readFileSync('dist/index.html', 'utf8');
const $ = load(html);
const [owner, repository] = (process.env.GITHUB_REPOSITORY || '').split('/');
const pagesBase = owner && repository && repository.toLowerCase() !== owner.toLowerCase() + '.github.io' ? '/' + repository : '';
const prefix = (process.env.BASE_PATH ?? pagesBase).replace(/\/$/, '') + '/';

function verifyLocal(url) {
  assert.ok(url.startsWith(prefix), 'Falta prefijo Pages: ' + url);
  const path = url.slice(prefix.length).split(/[?#]/)[0];
  assert.ok(existsSync(resolve('dist', path)), 'Recurso faltante: ' + url);
}

test('header informativo, sin reserva y con Instagram de marca', () => {
  assert.equal($('header .header-book').length, 0);
  assert.ok(!$('header').text().includes('Agendar hora'));
  assert.equal($('header .header-instagram').attr('href'), 'https://www.instagram.com/_urbanstudio.__/');
  assert.equal($('header .instagram-icon').length, 1);
  assert.equal($('header nav a').length, 5);
});

test('servicios y precios coinciden con las referencias', () => {
  assert.equal($('#servicios .service').length, 6);
  assert.deepEqual($('.price-row strong').toArray().map(el => $(el).text().trim()), ['$11.000', '$15.000', '$8.000', '$2.000', '$9.000']);
  assert.deepEqual($('.promo-row strong').toArray().map(el => $(el).text().trim()), ['$7.000', '$13.000']);
  assert.match($('.promo').text(), /DISPONIBILIDAD LIMITADA/);
});

test('WhatsApp solo es contacto directo; cada servicio tiene mensaje', () => {
  assert.equal($('#servicios a').length, 6);
  $('#servicios a').each((_, anchor) => {
    const url = new URL($(anchor).attr('href'));
    assert.equal(url.origin, 'https://wa.me');
    assert.equal(url.pathname, '/56940663834');
    assert.ok(url.searchParams.get('text')?.includes('consultar disponibilidad'));
  });
});

test('guía real de ubicación y galería conservadas', () => {
  assert.match($('#ubicacion').text(), /Claudio Vicuña 786/);
  assert.match($('#ubicacion').text(), /Segundo piso/);
  assert.equal($('.guide-grid figure').length, 2);
  assert.equal($('.gallery-item').length, 5);
  assert.equal($('.map-preview').length, 1);
  assert.match($('.map-preview').attr('href'), /google\.com\/maps/);
});

test('anclas internas tienen destino y las imágenes, fuentes y scripts existen bajo el base de Pages', () => {
  $('a[href^="#"]').each((_, a) => {
    const id = $(a).attr('href').slice(1);
    assert.equal($('[id]').filter((_, el) => $(el).attr('id') === id).length, 1, 'Ancla inválida: ' + id);
  });
  $('img[src], script[src], link[rel="stylesheet"][href], link[rel="icon"][href], [data-image]').each((_, el) => {
    const url = $(el).attr('src') || $(el).attr('href') || $(el).attr('data-image');
    if (url && !/^https?:|^data:/.test(url)) verifyLocal(url);
  });
  $('link[rel="stylesheet"]').each((_, el) => {
    const href = $(el).attr('href');
    if (!href?.startsWith(prefix)) return;
    const css = readFileSync(resolve('dist', href.slice(prefix.length)), 'utf8');
    for (const [, raw] of css.matchAll(/url\(([^)]+)\)/g)) {
      const url = raw.replace(/^['"]|['"]$/g,'');
      if (url.startsWith('data:')) continue;
      if (url.startsWith('/')) verifyLocal(url);
      else {
        const resolved = new URL(url, 'https://example.com' + href);
        verifyLocal(resolved.pathname);
      }
    }
  });
});

test('la página se prerenderiza con idioma y URL canónica correctos', () => {
  assert.equal($('html').attr('lang'), 'es-CL');
  assert.equal($('h1').length, 1);
  assert.match($('title').text(), /Urban Studio/);
  const canonical = new URL($('link[rel="canonical"]').attr('href'));
  assert.equal(canonical.pathname, prefix);
  assert.equal($('meta[property="og:image"]').attr('content')?.includes(prefix + 'assets/creative-3.webp'), true);
  assert.ok(existsSync('dist/.nojekyll'));
});
