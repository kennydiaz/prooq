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
    icon: 'chart',
    id: 'suitehub',
    title: 'SuiteHub',
    description: 'Software de gestión para PYMEs que crece con tu negocio.',
    features: [
      'Ventas, inventario y reportes en un solo lugar',
      'Versiones por tipo de negocio: taller, restaurante, tienda y más',
      'Varias sucursales',
      'Facturación digital conectada con el SENIAT',
      'WhatsApp y tareas automáticas',
    ],
    link: { label: 'Conocer SuiteHub', href: 'https://suitehub.net/' },
    highlight: true,
  },
  {
    icon: 'window',
    id: 'web',
    title: 'Desarrollo Web',
    description: 'Soluciones web profesionales para empresas y negocios.',
    features: ['Landing pages', 'Sitios corporativos', 'E-commerce', 'Aplicaciones web'],
  },
  {
    icon: 'monitor',
    title: 'Instalación y Activación de Software',
    description: 'Instalación profesional de software y paquetes empresariales.',
    features: [
      'Licencias originales',
      'Suite ofimática',
      'Software contable',
      'Soporte post-instalación',
    ],
  },
  {
    icon: 'wifi',
    id: 'redes',
    title: 'Redes y Conectividad',
    description: 'Optimización y configuración de redes empresariales y residenciales.',
    features: [
      'Wi-Fi empresarial',
      'Switches y routers',
      'Cableado estructurado',
      'Diagnóstico de red',
    ],
  },
  {
    icon: 'camera',
    id: 'seguridad',
    title: 'Seguridad Electrónica',
    description: 'Videovigilancia y control de acceso profesional.',
    features: [
      'Videovigilancia (CCTV)',
      'Control de acceso',
      'Alarmas y sensores',
      'Integración con móviles',
    ],
  },
  {
    icon: 'printer',
    title: 'Impresoras y Periféricos',
    description: 'Instalación y configuración de impresoras y periféricos de oficina.',
    features: ['Impresoras multifunción', 'Escáneres', 'POS y lectoras', 'Mantenimiento'],
  },
  {
    icon: 'lock',
    title: 'Seguridad Digital',
    description: 'Protección y optimización de sistemas y dispositivos.',
    features: ['Antivirus empresariales', 'Firewalls', 'Backups automáticos', 'Auditorías'],
  },
  {
    icon: 'monitor',
    id: 'soporte',
    title: 'Servicios Remotos y Asistencia Técnica',
    description: 'Soporte y soluciones rápidas sin visita presencial.',
    features: [
      'Acceso remoto seguro',
      'Soporte por chat/video',
      'Diagnóstico en línea',
      'Reparaciones express',
    ],
  },
  {
    icon: 'cloud',
    title: 'Servicios en la Nube',
    description: 'Configuración y gestión de servicios cloud empresariales.',
    features: [
      'Microsoft 365',
      'Google Workspace',
      'Almacenamiento en la nube',
      'Migración a la nube',
    ],
  },
  {
    icon: 'zap',
    title: 'Optimización y Mantenimiento Digital',
    description: 'Mejora de rendimiento y mantenimiento profesional de sistemas.',
    features: [
      'Tuning de rendimiento',
      'Limpieza de sistemas',
      'Actualizaciones',
      'Plan preventivo',
    ],
  },
  {
    icon: 'sliders',
    title: 'Asesorías y Configuraciones Especiales',
    description: 'Soluciones personalizadas y configuración de dispositivos inteligentes.',
    features: [
      'Setup IoT/Smart Home',
      'Personalización avanzada',
      'Migración de datos',
      'Recuperación de información',
    ],
  },
  {
    icon: 'bot',
    id: 'automatizacion',
    title: 'Agentes Inteligentes con n8n',
    description: 'Automatización avanzada y agentes inteligentes para empresas.',
    features: ['Workflows N8N', 'Chatbots IA', 'Integraciones API', 'Procesos automatizados'],
    highlight: true,
  },
];

/** Servicios que se muestran en la home: primero los destacados, luego el resto en orden. */
export const HOME_SERVICES: readonly DigitalService[] = [
  ...SERVICES.filter((s) => s.highlight),
  ...SERVICES.filter((s) => !s.highlight),
].slice(0, 6);
