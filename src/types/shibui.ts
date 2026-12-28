export type FormatId = '4:5' | '9:16';

export interface CarouselFormat {
  id: FormatId;
  label: string;
  shortLabel: string;
  width: number;
  height: number;
  description: string;
}

export const CAROUSEL_FORMATS: Record<FormatId, CarouselFormat> = {
  '4:5': {
    id: '4:5',
    label: 'Carrusel Post 4:5',
    shortLabel: '4:5 · 1080×1350',
    width: 1080,
    height: 1350,
    description: 'Ideal para publicaciones de carrusel en Instagram y LinkedIn',
  },
  '9:16': {
    id: '9:16',
    label: 'Historia 9:16',
    shortLabel: '9:16 · 1080×1920',
    width: 1080,
    height: 1920,
    description: 'Formato vertical completo para historias y secuencias móviles',
  },
};

export type FontFamilyOption =
  | 'Playfair Display'
  | 'Instrument Serif'
  | 'Cormorant Garamond'
  | 'Plus Jakarta Sans'
  | 'IBM Plex Mono'
  | 'Caveat';

export type TextAlign = 'left' | 'center' | 'right';
export type ElementType = 'text' | 'image' | 'shape' | 'sticker';
export type ShapeVariant = 'rect' | 'circle' | 'line-h' | 'line-v' | 'frame';
export type StickerVariant =
  | 'page-num'
  | 'swipe-arrow'
  | 'badge'
  | 'index-rule'
  | 'stamp'
  | 'washi-tape'
  | 'doodle-arrow'
  | 'doodle-star'
  | 'doodle-heart';

export type ImageFrameStyle = 'none' | 'polaroid' | 'print';
export type ImageShadowStyle = 'none' | 'soft' | 'deep';

export interface BaseElement {
  id: string;
  slideId: string;
  type: ElementType;
  /** X offset in pixels relative to the owning slide's left edge (can be negative or exceed slide width for panoramic cross-slide continuity) */
  x: number;
  /** Y offset in pixels relative to the top of the slide */
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
  zIndex: number;
  name?: string;
}

export interface TextElement extends BaseElement {
  type: 'text';
  content: string;
  fontFamily: FontFamilyOption;
  fontSize: number;
  fontWeight: 400 | 500 | 600 | 700;
  fontStyle: 'normal' | 'italic';
  color: string;
  textAlign: TextAlign;
  lineHeight: number;
  letterSpacing: number;
  textTransform?: 'none' | 'uppercase';
}

export interface ImageElement extends BaseElement {
  type: 'image';
  src: string;
  alt: string;
  objectFit: 'cover' | 'contain';
  borderRadius: number;
  grayscale?: boolean;
  contrast?: number;
  sepia?: number;
  brightness?: number;
  frameStyle?: ImageFrameStyle;
  polaroidCaption?: string;
  captionFont?: FontFamilyOption;
  shadow?: ImageShadowStyle;
}

export interface ShapeElement extends BaseElement {
  type: 'shape';
  shape: ShapeVariant;
  fill: string;
  stroke: string;
  strokeWidth: number;
  borderRadius: number;
}

export interface StickerElement extends BaseElement {
  type: 'sticker';
  variant: StickerVariant;
  label: string;
  sublabel?: string;
  color: string;
  backgroundColor: string;
  borderColor?: string;
  fontSize: number;
  fontFamily: FontFamilyOption;
}

export type CanvasElement = TextElement | ImageElement | ShapeElement | StickerElement;

export interface Slide {
  id: string;
  label: string;
  backgroundColor: string;
  paperTexture?: boolean;
  elements: CanvasElement[];
}

export interface BrandKit {
  accountName: string;
  handle: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  headingFont: FontFamilyOption;
  bodyFont: FontFamilyOption;
}

export type ExportFormat = 'png' | 'jpg';

export interface CarouselProject {
  id: string;
  title: string;
  format: FormatId;
  templateId?: string;
  updatedAt: string;
  brandKit?: BrandKit;
  autoPagination?: boolean;
  slides: Slide[];
}

export type TemplateCategory =
  | 'Scrapbook'
  | 'Cuadrícula'
  | 'Moodboard'
  | 'Polaroid'
  | 'Editorial'
  | 'Superpuesto'
  | 'Moda y belleza';

export const TEMPLATE_CATEGORIES: ('Todas' | TemplateCategory)[] = [
  'Todas',
  'Scrapbook',
  'Cuadrícula',
  'Moodboard',
  'Polaroid',
  'Editorial',
  'Superpuesto',
  'Moda y belleza',
];

export interface TemplateDefinition {
  id: string;
  name: string;
  category: TemplateCategory;
  description: string;
  format: FormatId;
  slideCount: number;
  tags: string[];
  accentColor: string;
  isPro?: boolean;
  createProject: () => CarouselProject;
}

export type ToolTab = 'templates' | 'text' | 'photos' | 'elements' | 'background' | 'brand';
export type ViewMode = 'continuous' | 'focused';
export type AppRoute = 'landing' | 'studio';

export const EDITORIAL_SWATCHES = [
  '#FAF9F6',
  '#EFECE6',
  '#E8E3D9',
  '#DFD9CE',
  '#FFFFFF',
  '#141413',
  '#1C1A18',
  '#3A3835',
  '#6E6D6A',
  '#C84B31',
  '#8C6D53',
  '#35403B',
] as const;

export const FONT_OPTIONS: { value: FontFamilyOption; label: string; group: string }[] = [
  { value: 'Playfair Display', label: 'Playfair Display', group: 'Serif editorial' },
  { value: 'Instrument Serif', label: 'Instrument Serif', group: 'Serif editorial' },
  { value: 'Cormorant Garamond', label: 'Cormorant Garamond', group: 'Serif clásica' },
  { value: 'Plus Jakarta Sans', label: 'Plus Jakarta Sans', group: 'Sans moderna' },
  { value: 'IBM Plex Mono', label: 'IBM Plex Mono', group: 'Monospace' },
  { value: 'Caveat', label: 'Caveat', group: 'Manuscrita' },
];
