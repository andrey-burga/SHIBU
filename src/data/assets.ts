export interface EditorialAsset {
  id: string;
  title: string;
  category: 'Arquitectura' | 'Objetos' | 'Estudio' | 'Galería';
  src: string;
  aspect: 'portrait' | 'landscape';
  isPanoramic?: boolean;
  caption: string;
}

export const EDITORIAL_ASSETS: EditorialAsset[] = [
  {
    id: 'arch-light',
    title: 'Luz diagonal',
    category: 'Arquitectura',
    src: '/src/assets/images/shibui_arch_light_1798241948069.jpg',
    aspect: 'portrait',
    caption: 'Interiores de piedra caliza y sombra matinal',
  },
  {
    id: 'ceramics-still',
    title: 'Vasija wabi-sabi',
    category: 'Objetos',
    src: '/src/assets/images/shibui_ceramics_still_1798241948420.jpg',
    aspect: 'portrait',
    caption: 'Cerámica mate sobre lino natural',
  },
  {
    id: 'studio-desk',
    title: 'Mesa de estudio',
    category: 'Estudio',
    src: '/src/assets/images/shibui_studio_desk_1798241949176.jpg',
    aspect: 'portrait',
    caption: 'Cuaderno abierto, pluma y café de la mañana',
  },
  {
    id: 'gallery-sculpture',
    title: 'Galería continua',
    category: 'Galería',
    src: '/src/assets/images/shibui_gallery_sculpture_1798241949549.jpg',
    aspect: 'landscape',
    isPanoramic: true,
    caption: 'Arcos de hormigón y escultura de basalto (panorámica)',
  },
  {
    id: 'botanical-shadow',
    title: 'Sombra de olivo',
    category: 'Objetos',
    src: '/src/assets/images/shibui_botanical_shadow_1798241949635.jpg',
    aspect: 'portrait',
    caption: 'Silueta botánica sobre muro de cal',
  },
  {
    id: 'monolith-facade',
    title: 'Fachada suiza',
    category: 'Arquitectura',
    src: '/src/assets/images/shibui_monolith_facade_1798241949810.jpg',
    aspect: 'portrait',
    caption: 'Geometría modular en piedra y cielo nublado',
  },
];
