import { listBlog } from '@prooq/data-client/blog';
import type { Loader } from 'astro/loaders';

/**
 * Trae de la API los artículos publicados de una sucursal y renderiza su Markdown en el
 * build. Se gestionan en el panel admin; el slug define la URL /<pais>/blog/<slug>.
 */
export function blogApiLoader(country: string): Loader {
  return {
    name: 'prooq-blog-api',
    async load({ store, parseData, renderMarkdown, logger }) {
      const entries: Parameters<typeof store.set>[0][] = [];
      try {
        for (const post of await listBlog(country)) {
          const data = await parseData({
            id: post.slug,
            data: {
              title: post.title,
              description: post.description,
              pubDate: post.pubDate,
              updatedDate: post.updatedDate ?? undefined,
              tags: post.tags ?? [],
              heroImage: post.heroImage ?? undefined,
              author: post.author,
              draft: post.draft,
            },
          });
          entries.push({
            id: post.slug,
            data,
            body: post.body,
            rendered: await renderMarkdown(post.body),
          });
        }
      } catch (err) {
        logger.warn(
          `No se pudo cargar el blog desde la API (${country}): ${
            err instanceof Error ? err.message : String(err)
          }. El blog quedará vacío en este build.`,
        );
        entries.length = 0;
      }

      store.clear();
      for (const entry of entries) store.set(entry);

      // Astro guarda este almacén en disco 500 ms después del último cambio. Si al terminar
      // el loader hay un guardado anterior a medias, Astro repite el viejo y pierde los
      // artículos (writeFileAtomic en mutable-data-store.js, también en Astro 7.5). La API
      // tarda casi eso, así que pasaba a menudo. Los cambios de arriba reinician la cuenta:
      // esta pausa, menor que 500 ms, deja terminar al anterior sin que empiece otro.
      await new Promise((resolve) => setTimeout(resolve, 300));
    },
  };
}
