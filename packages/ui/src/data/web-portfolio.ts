/**
 * Portafolio web: sitios propios de los clientes y empresas del grupo.
 * Las capturas vienen del portafolio de AeroVision (repo aerovision/sitio,
 * images/portfolio-web, commit 7916a86). Si allá se rehace una captura,
 * se vuelve a copiar aquí con el mismo nombre.
 * Es la misma lista en las cuatro sucursales (decisión de Kenny, 2026-12-21).
 * En USA van primero los de allá: US_FIRST (2026-12-23).
 */
import type { ImageMetadata } from 'astro';
import aquicabemos from '../assets/portfolio-web/aquicabemos.webp';
import bgs50 from '../assets/portfolio-web/bgs50.webp';
import bgselectrician from '../assets/portfolio-web/bgselectrician.webp';
import bgsvision from '../assets/portfolio-web/bgsvision.webp';
import bootsgloves from '../assets/portfolio-web/bootsgloves.webp';
import dakamarpty from '../assets/portfolio-web/dakamarpty.webp';
import dastvnetwork from '../assets/portfolio-web/dastvnetwork.webp';
import ebop from '../assets/portfolio-web/e-bop.webp';
import invfortune from '../assets/portfolio-web/invfortune.webp';
import kmseguridadpty from '../assets/portfolio-web/kmseguridadpty.webp';
import makanolake from '../assets/portfolio-web/makanolake.webp';
import mansionperruna from '../assets/portfolio-web/mansionperruna.webp';
import vieniqua from '../assets/portfolio-web/vieniqua.webp';

export interface WebPortfolioSite {
  client: string;
  url: string;
  image: ImageMetadata;
  description: { es: string; en: string };
}

export const WEB_PORTFOLIO: readonly WebPortfolioSite[] = [
  {
    client: 'Dakamar',
    url: 'https://dakamarpty.com',
    image: dakamarpty,
    description: {
      es: 'Envases desechables para restaurantes en Panamá, con pedidos en línea.',
      en: 'Disposable food packaging for restaurants in Panama, with online ordering.',
    },
  },
  {
    client: 'Fortune',
    url: 'https://invfortune.com',
    image: invfortune,
    description: {
      es: 'Plásticos al mayor para Panamá y Venezuela, con catálogo y cotizaciones.',
      en: 'Wholesale plastics for Panama and Venezuela, with catalog and quotes.',
    },
  },
  {
    client: 'Mansión Perruna',
    url: 'https://mansionperruna.com',
    image: mansionperruna,
    description: {
      es: 'Hospedaje, guardería y paseos para mascotas en Panamá.',
      en: 'Pet boarding, daycare and dog walking in Panama.',
    },
  },
  {
    client: 'Vieni Qua',
    url: 'https://vieniqua.com',
    image: vieniqua,
    description: {
      es: 'Restaurante de comida italiana.',
      en: 'Italian restaurant.',
    },
  },
  {
    client: 'KM Seguridad',
    url: 'https://kmseguridadpty.com',
    image: kmseguridadpty,
    description: {
      es: 'Cámaras de seguridad, control de acceso, cercos eléctricos y alarmas en Panamá Oeste.',
      en: 'Security cameras, access control, electric fences and alarms in West Panama.',
    },
  },
  {
    client: 'Makano Lake',
    url: 'https://makanolake.com',
    image: makanolake,
    description: {
      es: 'Cabañas agroturísticas junto al lago San Carlos.',
      en: 'Agritourism cabins by Lake San Carlos.',
    },
  },
  {
    client: 'Aquí Cabemos',
    url: 'https://aquicabemos.com',
    image: aquicabemos,
    description: {
      es: 'Alquiler de mesas y sillas para celebraciones en Panamá.',
      en: 'Table and chair rentals for events in Panama.',
    },
  },
  {
    client: 'BGS Group',
    url: 'https://bgs50.com',
    image: bgs50,
    description: {
      es: 'Grupo de servicios y soluciones para la industria eléctrica y de construcción.',
      en: 'Group of services and solutions for the electrical and construction industry.',
    },
  },
  {
    client: 'BGS Electrician',
    url: 'https://bgselectrician.com',
    image: bgselectrician,
    description: {
      es: 'Personal y staffing para contratistas eléctricos.',
      en: 'Manpower and staffing partner for electrical contractors.',
    },
  },
  {
    client: 'BGS Vision',
    url: 'https://bgsvision.com',
    image: bgsvision,
    description: {
      es: 'Monitoreo de obras 24/7 con inteligencia artificial y drones.',
      en: '24/7 jobsite monitoring with artificial intelligence and drones.',
    },
  },
  {
    client: 'E-Bop',
    url: 'https://e-bop.com',
    image: ebop,
    description: {
      es: 'Plataforma para controlar mano de obra, materiales y plazos en proyectos eléctricos.',
      en: 'Platform to track labor, materials and schedules on electrical projects.',
    },
  },
  {
    client: 'Boots & Gloves',
    url: 'https://bootsgloves.com',
    image: bootsgloves,
    description: {
      es: 'Demolición, retiro de escombros y limpieza en Atlanta, Georgia.',
      en: 'Professional demolition, debris removal and cleanup in Atlanta, Georgia.',
    },
  },
  {
    client: 'DAS TV Network',
    url: 'https://dastvnetwork.com',
    image: dastvnetwork,
    description: {
      es: 'Tecnología de marketing y publicidad digital.',
      en: 'Marketing technology and digital advertising.',
    },
  },
];

/** Orden para USA. Makano Lake va al final para que no salga en la portada, que muestra 12. */
const US_FIRST = [
  'BGS Vision',
  'BGS Electrician',
  'E-Bop',
  'Boots & Gloves',
  'DAS TV Network',
  'BGS Group',
];
const rank = (site: WebPortfolioSite): number => {
  const at = US_FIRST.indexOf(site.client);
  if (at >= 0) return at;
  return US_FIRST.length + (site.client === 'Makano Lake' ? 1 : 0);
};
export const WEB_PORTFOLIO_US: readonly WebPortfolioSite[] = [...WEB_PORTFOLIO].sort(
  (a, b) => rank(a) - rank(b),
);
