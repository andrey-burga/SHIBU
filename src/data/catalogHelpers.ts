import type {
  FontFamilyOption,
  ImageElement,
  ImageFrameStyle,
  ImageShadowStyle,
  ShapeElement,
  ShapeVariant,
  StickerElement,
  StickerVariant,
  TextAlign,
  TextElement,
} from '../types/shibui';
import { createId } from '../utils/id';

export const IMG_ARCH = '/src/assets/images/shibui_arch_light_1798241948069.jpg';
export const IMG_CERAMICS = '/src/assets/images/shibui_ceramics_still_1798241948420.jpg';
export const IMG_DESK = '/src/assets/images/shibui_studio_desk_1798241949176.jpg';
export const IMG_GALLERY = '/src/assets/images/shibui_gallery_sculpture_1798241949549.jpg';
export const IMG_BOTANICAL = '/src/assets/images/shibui_botanical_shadow_1798241949635.jpg';
export const IMG_MONOLITH = '/src/assets/images/shibui_monolith_facade_1798241949810.jpg';

export function img(
  slideId: string,
  src: string,
  alt: string,
  x: number,
  y: number,
  width: number,
  height: number,
  opts: {
    rotation?: number;
    zIndex?: number;
    opacity?: number;
    borderRadius?: number;
    grayscale?: boolean;
    contrast?: number;
    sepia?: number;
    brightness?: number;
    frameStyle?: ImageFrameStyle;
    polaroidCaption?: string;
    captionFont?: FontFamilyOption;
    shadow?: ImageShadowStyle;
    objectFit?: 'cover' | 'contain';
  } = {}
): ImageElement {
  return {
    id: createId('el'),
    slideId,
    type: 'image',
    src,
    alt,
    objectFit: opts.objectFit ?? 'cover',
    borderRadius: opts.borderRadius ?? 0,
    x,
    y,
    width,
    height,
    rotation: opts.rotation ?? 0,
    opacity: opts.opacity ?? 1,
    zIndex: opts.zIndex ?? 2,
    grayscale: opts.grayscale,
    contrast: opts.contrast,
    sepia: opts.sepia,
    brightness: opts.brightness,
    frameStyle: opts.frameStyle,
    polaroidCaption: opts.polaroidCaption,
    captionFont: opts.captionFont,
    shadow: opts.shadow,
  };
}

export function txt(
  slideId: string,
  content: string,
  x: number,
  y: number,
  width: number,
  height: number,
  opts: {
    fontFamily?: FontFamilyOption;
    fontSize?: number;
    fontWeight?: 400 | 500 | 600 | 700;
    fontStyle?: 'normal' | 'italic';
    color?: string;
    textAlign?: TextAlign;
    lineHeight?: number;
    letterSpacing?: number;
    textTransform?: 'none' | 'uppercase';
    rotation?: number;
    zIndex?: number;
    opacity?: number;
  } = {}
): TextElement {
  return {
    id: createId('el'),
    slideId,
    type: 'text',
    content,
    fontFamily: opts.fontFamily ?? 'Playfair Display',
    fontSize: opts.fontSize ?? 48,
    fontWeight: opts.fontWeight ?? 400,
    fontStyle: opts.fontStyle ?? 'normal',
    color: opts.color ?? '#141413',
    textAlign: opts.textAlign ?? 'left',
    lineHeight: opts.lineHeight ?? 1.15,
    letterSpacing: opts.letterSpacing ?? 0,
    textTransform: opts.textTransform,
    x,
    y,
    width,
    height,
    rotation: opts.rotation ?? 0,
    opacity: opts.opacity ?? 1,
    zIndex: opts.zIndex ?? 5,
  };
}

export function shape(
  slideId: string,
  variant: ShapeVariant,
  x: number,
  y: number,
  width: number,
  height: number,
  opts: {
    fill?: string;
    stroke?: string;
    strokeWidth?: number;
    borderRadius?: number;
    rotation?: number;
    opacity?: number;
    zIndex?: number;
  } = {}
): ShapeElement {
  return {
    id: createId('el'),
    slideId,
    type: 'shape',
    shape: variant,
    fill: opts.fill ?? 'transparent',
    stroke: opts.stroke ?? '#141413',
    strokeWidth: opts.strokeWidth ?? 0,
    borderRadius: opts.borderRadius ?? 0,
    x,
    y,
    width,
    height,
    rotation: opts.rotation ?? 0,
    opacity: opts.opacity ?? 1,
    zIndex: opts.zIndex ?? 1,
  };
}

export function tape(
  slideId: string,
  x: number,
  y: number,
  width = 210,
  height = 50,
  rotation = -6,
  color = 'rgba(255,255,255,0.48)',
  zIndex = 9
): StickerElement {
  return {
    id: createId('el'),
    slideId,
    type: 'sticker',
    variant: 'washi-tape',
    label: 'Cinta washi',
    color: '#141413',
    backgroundColor: color,
    fontSize: 16,
    fontFamily: 'Plus Jakarta Sans',
    x,
    y,
    width,
    height,
    rotation,
    opacity: 0.94,
    zIndex,
  };
}

export function doodle(
  slideId: string,
  variant: 'doodle-arrow' | 'doodle-star' | 'doodle-heart',
  x: number,
  y: number,
  width: number,
  height: number,
  color = '#141413',
  rotation = 0,
  zIndex = 10,
  opacity = 0.85
): StickerElement {
  return {
    id: createId('el'),
    slideId,
    type: 'sticker',
    variant,
    label: variant,
    color,
    backgroundColor: 'transparent',
    fontSize: 18,
    fontFamily: 'Caveat',
    x,
    y,
    width,
    height,
    rotation,
    opacity,
    zIndex,
  };
}

export function sticker(
  slideId: string,
  variant: StickerVariant,
  label: string,
  x: number,
  y: number,
  width: number,
  height: number,
  opts: {
    sublabel?: string;
    color?: string;
    backgroundColor?: string;
    borderColor?: string;
    fontSize?: number;
    fontFamily?: FontFamilyOption;
    rotation?: number;
    zIndex?: number;
    opacity?: number;
  } = {}
): StickerElement {
  return {
    id: createId('el'),
    slideId,
    type: 'sticker',
    variant,
    label,
    sublabel: opts.sublabel,
    color: opts.color ?? '#141413',
    backgroundColor: opts.backgroundColor ?? 'transparent',
    borderColor: opts.borderColor,
    fontSize: opts.fontSize ?? 22,
    fontFamily: opts.fontFamily ?? 'IBM Plex Mono',
    x,
    y,
    width,
    height,
    rotation: opts.rotation ?? 0,
    opacity: opts.opacity ?? 1,
    zIndex: opts.zIndex ?? 8,
  };
}
