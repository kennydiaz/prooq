import type { IconName } from '@prooq/ui';

/**
 * Catálogo de servicios de esta sucursal. Fuente única: lo usan la página
 * /servicios (catálogo completo) y la home (vista previa con enlace al catálogo).
 */
export interface DigitalService {
  /** Ancla en la página de servicios. La portada global enlaza a ella. */
  id?: string;
  icon: IconName;
  title: string;
  description: string;
  features: readonly string[];
  /** Enlace a la página del producto, si la tiene. */
  link?: { label: string; href: string };
  highlight?: boolean;
}

export const SERVICES: readonly DigitalService[] = [
  {
    icon: 'window',
    id: 'web',
    title: 'Desarrollo Web',
    description:
      'Sitios web modernos, responsivos y optimizados. Desde landing pages hasta aplicaciones web complejas.',
    features: [
      'Diseño responsive y moderno',
      'Optimización SEO',
      'E-commerce y tiendas online',
      'Aplicaciones web personalizadas',
      'CMS administrables',
    ],
    highlight: true,
  },
  {
    icon: 'bot',
    id: 'automatizacion',
    title: 'Agentes Inteligentes',
    description: 'Chatbots e IA conversacional para automatizar la atención al cliente 24/7.',
    features: [
      'Chatbots inteligentes con n8n',
      'Asistentes virtuales',
      'Automatización de procesos',
      'Integración con sistemas existentes',
      'Workflows IA personalizados',
    ],
    highlight: true,
  },
  {
    icon: 'chart',
    id: 'suitehub',
    title: 'SuiteHub',
    description: 'Software de gestión para pymes que crece con tu negocio.',
    features: [
      'Ventas, inventario y reportes en un solo lugar',
      'Versiones por tipo de negocio: taller, restaurante, tienda y más',
      'Varias sucursales',
      'WhatsApp y tareas automáticas',
      'Disponible en español e inglés',
    ],
    link: { label: 'Conocer SuiteHub', href: 'https://suitehub.net/' },
    highlight: true,
  },
  {
    icon: 'compass',
    title: 'Consultoría Digital',
    description:
      'Asesoramiento especializado en transformación digital para empresas en Cádiz y Andalucía.',
    features: [
      'Estrategia digital',
      'Análisis de procesos',
      'Implementación tecnológica',
      'Formación y soporte',
    ],
  },
];

/** Servicios que se muestran en la home: primero los destacados, luego el resto en orden. */
export const HOME_SERVICES: readonly DigitalService[] = [
  ...SERVICES.filter((s) => s.highlight),
  ...SERVICES.filter((s) => !s.highlight),
].slice(0, 6);
