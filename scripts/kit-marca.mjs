#!/usr/bin/env node
/**
 * Genera el kit de marca que se descarga en prooq.com/recursos-de-marca/ y
 * prooq.com/brand-assets/, a partir del repo de marca (C:\dev\prooq-sa\marca).
 * Los originales no se tocan. Mismo método que el kit de AeroVision.
 *
 * Deja en apps/portal/public/kit-de-marca/ los SVG, PDF y PNG, el ZIP y LEEME.txt,
 * y en apps/portal/src/data/kit-marca.json la lista que lee la página.
 *
 * La versión de bordado se deriva aquí del logo oficial: sin la línea gris (queda
 * de menos de 1 mm), con el nombre más cerca de los hexágonos, sin las piezas que
 * van tapadas y con 2 hilos como máximo.
 *
 * El ícono (el panal, aprobado por Kenny el 2026-12-23) se dibuja aquí con honeycomb().
 * De ahí salen también las fotos de perfil y apps/portal/public/favicons/.
 *
 * Uso, desde la raíz del repo:  node scripts/kit-marca.mjs
 * Requiere ImageMagick 7 (magick), Google Chrome o Edge y el tar.exe de Windows.
 */
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MARCA = resolve(REPO, '../marca/prooq-paquete-marca');
const OUT = join(REPO, 'apps/portal/public/kit-de-marca');
const DATA = join(REPO, 'apps/portal/src/data/kit-marca.json');
const FAVICONS = join(REPO, 'apps/portal/public/favicons');
const ZIP = 'prooq-kit-de-marca.zip';
const TAR = 'C:/Windows/System32/tar.exe';
const CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].find(existsSync);

const NAVY = '#0A2540';
const BLUE = '#1E5BB8';
const WHITE = '#FFFFFF';
const BLUE_ON_DARK = '#5B9BFF';

const source = (file) => readFileSync(join(MARCA, file), 'utf8');

/** Logo para bordado. Los índices son los de los <path> de 02-svg/prooq-color-navy.svg. */
function embroidery(main, accent) {
  const paths = source('02-svg/prooq-color-navy.svg').match(/<path[^>]*\/>/g);
  if (paths?.length !== 21) throw new Error('El logo oficial cambió: revisar los índices');
  const paint = (i, color) =>
    `  <path fill="${color}" fill-rule="evenodd" d="${paths[i].match(/ d="([^"]*)"/)[1]}"/>`;
  // 0 es la línea; 3 a 9 quedan debajo del hexágono del medio y solo duplicarían puntadas.
  const symbol = [
    paint(1, main),
    paint(2, accent),
    paint(10, accent),
    paint(11, main),
    paint(12, main),
  ];
  const wordmark = [13, 14, 15, 16, 17, 18, 19, 20].map((i) => paint(i, main));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="10.01 4.4 375.25 215.4" width="375.25" height="215.4" role="img" aria-label="PROOQ">
<title>PROOQ</title>
${symbol.join('\n')}
  <g transform="translate(0 -13)">
${wordmark.join('\n')}
  </g>
</svg>
`;
}

/**
 * Ícono: los tres hexágonos del logo en panal, los tres en anillo.
 * small: los tres llenos, para tamaños de menos de 32 px, donde los anillos se cierran.
 * El círculo que lo envuelve está centrado en 0,0, así que calza en un recorte redondo.
 */
const RADIUS = 54;
const STEP = 57.6;
const hexagon = (r, [cx, cy]) =>
  `M${[0, 60, 120, 180, 240, 300]
    .map((deg) => (deg * Math.PI) / 180)
    .map((a) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`)
    .join('L')}Z`;

function honeycomb(main, accent, { small = false, side = 0, shift = 0, bg = '', round = 0 } = {}) {
  const h = (STEP * Math.sqrt(3)) / 2;
  const ring = (c) => hexagon(RADIUS, c) + (small ? '' : hexagon(RADIUS * 0.64, c));
  const cell = (d, color) => `  <path fill="${color}" fill-rule="evenodd" d="${d}"/>`;
  const f = (n) => n.toFixed(2);
  // Sin side: caja ajustada al dibujo. Con side: cuadrado de ese lado, con fondo.
  const box = side
    ? [shift - side / 2, -side / 2, side, side]
    : [
        -STEP / 2 - RADIUS - 4,
        -h - (RADIUS * Math.sqrt(3)) / 2 - 4,
        1.5 * STEP + 2 * RADIUS + 8,
        2 * h + RADIUS * Math.sqrt(3) + 8,
      ];
  const [x, y, w, t] = box.map(f);
  const back = bg
    ? `  <rect x="${x}" y="${y}" width="${w}" height="${t}" rx="${f(side * round)}" fill="${bg}"/>\n`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${t}" width="${w}" height="${t}" role="img" aria-label="PROOQ">
<title>PROOQ</title>
${back}${cell(ring([-STEP / 2, -h]), main)}
${cell(ring([-STEP / 2, h]), main)}
${cell(ring([STEP, 0]), accent)}
</svg>
`;
}

const L = (es, en) => ({ es, en });
const onLight = L('Color, para fondo claro', 'Color, for light backgrounds');
const onDark = L('Color, para fondo oscuro', 'Color, for dark backgrounds');

// Cada pieza: id, svg de origen, nombre, fondo de la vista previa, ancho del PNG.
const GROUPS = [
  {
    id: 'bordado',
    items: [
      [
        'bordado-2-hilos-tela-clara',
        () => embroidery(NAVY, BLUE),
        L('2 hilos, tela clara', '2 threads, light fabric'),
        'light',
        4000,
      ],
      [
        'bordado-2-hilos-tela-oscura',
        () => embroidery(WHITE, BLUE_ON_DARK),
        L('2 hilos, tela oscura', '2 threads, dark fabric'),
        'dark',
        4000,
      ],
      [
        'bordado-1-hilo-navy',
        () => embroidery(NAVY, NAVY),
        L('1 hilo, navy', '1 thread, navy'),
        'light',
        4000,
      ],
      [
        'bordado-1-hilo-blanco',
        () => embroidery(WHITE, WHITE),
        L('1 hilo, blanco', '1 thread, white'),
        'dark',
        4000,
      ],
    ],
  },
  {
    id: 'logo',
    items: [
      ['logo-color-fondo-claro', '02-svg/prooq-color-navy.svg', onLight, 'light', 4000],
      ['logo-color-fondo-oscuro', '02-svg/prooq-negativo.svg', onDark, 'dark', 4000],
      [
        'logo-negro',
        '02-svg/prooq-mono-negro.svg',
        L('Una tinta, negro', 'One ink, black'),
        'light',
        4000,
      ],
      [
        'logo-blanco',
        '02-svg/prooq-mono-blanco.svg',
        L('Una tinta, blanco', 'One ink, white'),
        'dark',
        4000,
      ],
    ],
  },
  {
    id: 'horizontal',
    items: [
      [
        'horizontal-fondo-claro',
        '06-lockups/prooq-horizontal-color-navy.svg',
        onLight,
        'light',
        4000,
      ],
      ['horizontal-fondo-oscuro', '06-lockups/prooq-horizontal-negativo.svg', onDark, 'dark', 4000],
    ],
  },
  {
    id: 'icono',
    items: [
      ['icono-fondo-claro', () => honeycomb(NAVY, BLUE), onLight, 'light', 3000],
      ['icono-fondo-oscuro', () => honeycomb(WHITE, BLUE_ON_DARK), onDark, 'dark', 3000],
      [
        'icono-negro',
        () => honeycomb('#000000', '#000000'),
        L('Una tinta, negro', 'One ink, black'),
        'light',
        3000,
      ],
      [
        'icono-blanco',
        () => honeycomb(WHITE, WHITE),
        L('Una tinta, blanco', 'One ink, white'),
        'dark',
        3000,
      ],
    ],
  },
];

// Uso digital. Las fotos de perfil son cuadradas y a sangre: solo PNG.
const AVATAR = { side: 340 };
const DIGITAL = [
  [
    'perfil-navy',
    honeycomb(WHITE, BLUE_ON_DARK, { ...AVATAR, bg: NAVY }),
    L('Foto de perfil, navy', 'Profile picture, navy'),
    'dark',
    1000,
  ],
  [
    'perfil-blanco',
    honeycomb(NAVY, BLUE, { ...AVATAR, bg: WHITE }),
    L('Foto de perfil, blanca', 'Profile picture, white'),
    'light',
    1000,
  ],
  [
    'icono-pequeno-fondo-claro',
    honeycomb(NAVY, BLUE, { small: true }),
    L('Ícono pequeño, fondo claro', 'Small icon, light background'),
    'light',
    0,
  ],
  [
    'icono-pequeno-fondo-oscuro',
    honeycomb(WHITE, BLUE_ON_DARK, { small: true }),
    L('Ícono pequeño, fondo oscuro', 'Small icon, dark background'),
    'dark',
    0,
  ],
];

// Favicons: sobre navy, para que se vean igual en pestañas claras y oscuras.
const tile = (options) => honeycomb(WHITE, BLUE_ON_DARK, { bg: NAVY, shift: 9, ...options });
const FAVICON_SMALL = tile({ small: true, side: 236, round: 0.2 });
const FAVICON_FILES = [
  ['favicon-16.png', FAVICON_SMALL, 16],
  ['favicon-32.png', FAVICON_SMALL, 32],
  ['apple-touch-icon.png', tile({ side: 290 }), 180],
  ['icon-192.png', tile({ side: 270, round: 0.2 }), 192],
  ['icon-512.png', tile({ side: 270, round: 0.2 }), 512],
];

const LEEME = `PROOQ · Kit de marca / Brand kit
=================================

svg/  Vector original. Para bordado (ponchado), vinil, serigrafía y rotulación.
pdf/  El mismo vector. Abre en Illustrator, CorelDRAW e Inkscape. Color en RGB.
png/  Fondo transparente. Para impresión digital y material digital.
Las letras ya son trazos: no hace falta instalar ninguna fuente.

Colores (CMYK y Pantone aproximados: confirmar con guía física)
---------------------------------------------------------------
Navy         HEX #0A2540   RGB 10 37 64     CMYK 64 56 29 69   Pantone 282 C
Azul PROOQ   HEX #1E5BB8   RGB 30 91 184    CMYK 95 53 0 2     Pantone 2935 C
Azul prof.   HEX #0B1F73   RGB 11 31 115    CMYK 97 88 6 31    Pantone 2748 C
Gris         HEX #6B7280   RGB 107 114 128  CMYK 50 36 23 20   Pantone 430 C
Blanco       HEX #FFFFFF

Reglas
------
- Para bordar usa los archivos "bordado": no llevan la línea gris, que es
  demasiado fina para la aguja. Ancho mínimo sugerido: 8 cm. Más pequeño, el
  ícono, desde 3 cm. En pantalla, a menos de 32 px, el ícono "pequeno".
- Tela o fondo oscuro: versión "oscuro" o "blanco". Claro: "claro", "navy" o "negro".
- No gires, estires, cambies de color ni pongas sombra o contorno al logo.
- Deja alrededor un espacio libre igual al grosor de un hexágono, como mínimo.
- Mándanos una muestra antes de producir.

ENGLISH: use the "bordado" files for embroidery (min. width 8 cm / 3.15 in), do not
alter the logo, and send us a sample before production. Pantone and CMYK values are
approximate.

info@prooq.com · https://prooq.com/recursos-de-marca/ · https://prooq.com/brand-assets/
`;

const execFileP = promisify(execFile);
const run = async (cmd, args) => (await execFileP(cmd, args)).stdout;

/** Corre las piezas de a 4: rápido, sin saturar el equipo con ventanas de Chrome. */
async function pool(tasks, size = 4) {
  const results = [];
  let next = 0;
  const worker = async () => {
    while (next < tasks.length) {
      const i = next++;
      results[i] = await tasks[i]();
    }
  };
  await Promise.all(Array.from({ length: size }, worker));
  return results;
}

function svgSize(svg) {
  const m = svg.match(/viewBox="[-\d.]+ [-\d.]+ ([\d.]+) ([\d.]+)"/);
  if (!m) throw new Error('SVG sin viewBox');
  return [Number(m[1]), Number(m[2])];
}

async function pdf(svg, file, dir) {
  // El SVG va en línea para que Chrome lo escriba como vector, sin rasterizar.
  const [w, h] = svgSize(svg);
  mkdirSync(dir, { recursive: true });
  const html = join(dir, 'pagina.html');
  writeFileSync(
    html,
    `<!DOCTYPE html><html><head><meta charset="utf-8"><title>PROOQ</title><style>
@page { size: ${w}px ${h}px; margin: 0 }
html, body { margin: 0; padding: 0 }
body > svg { display: block; width: ${w}px; height: ${Math.floor(h)}px }
</style></head><body>${svg}</body></html>`,
  );
  await run(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    `--user-data-dir=${join(dir, 'perfil')}`,
    `--print-to-pdf=${file}`,
    pathToFileURL(html).href,
  ]);
  const raw = readFileSync(file, 'latin1');
  if (/\/Subtype\s*\/Image/.test(raw)) throw new Error(`${file}: trae una imagen, no vector`);
  if ((raw.match(/\/Type\s*\/Page\b/g) ?? []).length !== 1)
    throw new Error(`${file}: no es de 1 página`);
}

// Se rasteriza a más del doble y se reduce: bordes más limpios.
const density = (svgFile, width) =>
  String(Math.ceil((96 * width * 2.2) / svgSize(readFileSync(svgFile, 'utf8'))[0]));

async function png(svgFile, file, width) {
  await run('magick', [
    '-background',
    'none',
    '-density',
    density(svgFile, width),
    svgFile,
    '-trim',
    '+repage',
    '-resize',
    `${width}x`,
    '-bordercolor',
    'none',
    '-border',
    String(Math.round(width * 0.03)),
    '-units',
    'PixelsPerInch',
    '-density',
    '300',
    '-strip',
    '-depth',
    '8',
    '-define',
    'png:compression-level=9',
    `PNG32:${file}`,
  ]);
}

/** Rasteriza un SVG cuadrado, ya con su fondo, al tamaño exacto. */
async function square(svg, file, px, dir) {
  mkdirSync(dir, { recursive: true });
  const svgFile = join(dir, 'cuadrado.svg');
  writeFileSync(svgFile, svg);
  await run('magick', [
    '-background',
    'none',
    '-density',
    String(Math.max(300, Number(density(svgFile, px)))),
    svgFile,
    '-resize',
    `${px}x${px}!`,
    '-strip',
    '-depth',
    '8',
    `PNG32:${file}`,
  ]);
}

if (!CHROME) throw new Error('No encontré Chrome ni Edge para generar los PDF');
if (!existsSync(MARCA)) throw new Error(`No encontré el paquete de marca en ${MARCA}`);

rmSync(OUT, { recursive: true, force: true });
for (const d of ['svg', 'pdf', 'png']) mkdirSync(join(OUT, d), { recursive: true });
mkdirSync(dirname(DATA), { recursive: true });
const tmp = join(tmpdir(), `kit-marca-${process.pid}`);
mkdirSync(tmp, { recursive: true });

const entry = (file) => ({ file, bytes: statSync(join(OUT, file)).size });
const pngEntry = async (file) => ({
  ...entry(file),
  px: await run('magick', ['identify', '-format', '%w×%h', join(OUT, file)]),
});

try {
  const logoTasks = GROUPS.flatMap((group) =>
    group.items.map(([id, src, label, bg, width]) => async () => {
      const svg = typeof src === 'function' ? src() : source(src);
      const files = ['svg', 'pdf', 'png'].map((ext) => `${ext}/prooq-${id}.${ext}`);
      writeFileSync(join(OUT, files[0]), svg);
      await pdf(svg, join(OUT, files[1]), join(tmp, id));
      await png(join(OUT, files[0]), join(OUT, files[2]), width);
      return {
        group: group.id,
        item: {
          id,
          label,
          bg,
          preview: files[0],
          svg: entry(files[0]),
          pdf: entry(files[1]),
          png: await pngEntry(files[2]),
        },
      };
    }),
  );
  const digitalTasks = DIGITAL.map(([id, svg, label, bg, px]) => async () => {
    const file = `png/prooq-${id}.png`;
    if (px) {
      await square(svg, join(OUT, file), px, join(tmp, id));
      return {
        group: 'digital',
        item: { id, label, bg, preview: file, png: await pngEntry(file) },
      };
    }
    const svgFile = `svg/prooq-${id}.svg`;
    writeFileSync(join(OUT, svgFile), svg);
    await png(join(OUT, svgFile), join(OUT, file), 1000);
    return {
      group: 'digital',
      item: { id, label, bg, preview: svgFile, svg: entry(svgFile), png: await pngEntry(file) },
    };
  });
  writeFileSync(join(FAVICONS, 'favicon.svg'), FAVICON_SMALL);
  const faviconTasks = FAVICON_FILES.map(
    ([file, svg, px]) =>
      () =>
        square(svg, join(FAVICONS, file), px, join(tmp, file)),
  );

  const done = (await pool([...logoTasks, ...digitalTasks, ...faviconTasks])).filter(Boolean);
  const groups = [...GROUPS.map((g) => g.id), 'digital'].map((id) => ({
    id,
    items: done.filter((d) => d.group === id).map((d) => d.item),
  }));

  writeFileSync(join(OUT, 'LEEME.txt'), LEEME.replace(/\n/g, '\r\n'));
  await run(TAR, ['-a', '-c', '-f', join(OUT, ZIP), '-C', OUT, 'LEEME.txt', 'svg', 'pdf', 'png']);
  // Va en los enlaces (?v=): el CDN guarda los archivos varios días con el mismo nombre.
  const hash = createHash('sha1').update(LEEME);
  for (const g of groups) for (const i of g.items) hash.update(readFileSync(join(OUT, i.preview)));
  const version = hash.digest('hex').slice(0, 8);
  writeFileSync(DATA, `${JSON.stringify({ version, zip: entry(ZIP), groups }, null, 2)}\n`);
  console.log(`Listo: ${OUT} · ZIP ${(entry(ZIP).bytes / 1048576).toFixed(1)} MB`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
