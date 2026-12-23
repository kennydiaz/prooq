/**
 * Comprueba que cada artículo publicado en la API tenga su página en el build.
 * Si el blog de un país se compila vacío, el rsync --delete del deploy borraría
 * sus artículos de producción sin avisar. Lo corre deploy-runner.yml antes de
 * subir las páginas. Uso, después de `pnpm build`: node scripts/verificar-blog.mjs
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const API = process.env.PUBLIC_API_URL ?? 'https://api.prooq.com';
const SITES = { PA: 'pty', US: 'usa', ES: 'esp', VE: 'ven' };

async function publishedPosts() {
  let error;
  for (const wait of [0, 3, 10]) {
    await new Promise((resolve) => setTimeout(resolve, wait * 1000));
    try {
      const res = await fetch(new URL('/api/blog', API), { signal: AbortSignal.timeout(15000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const posts = await res.json();
      if (!Array.isArray(posts) || posts.length === 0) throw new Error('no devolvió artículos');
      return posts;
    } catch (err) {
      error = err;
    }
  }
  throw new Error(`No se pudo consultar el blog en la API: ${error.message}`);
}

try {
  const posts = await publishedPosts();
  const missing = [];
  for (const [country, site] of Object.entries(SITES)) {
    const slugs = posts.filter((p) => p.country === country).map((p) => p.slug);
    const lost = slugs.filter(
      (slug) => !existsSync(join(ROOT, 'apps', site, 'dist', 'blog', slug, 'index.html')),
    );
    console.log(`${site}: ${slugs.length - lost.length} de ${slugs.length} artículos`);
    missing.push(...lost.map((slug) => `/${site}/blog/${slug}/`));
  }
  if (missing.length > 0) throw new Error(`Faltan artículos en el build: ${missing.join(', ')}`);
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
