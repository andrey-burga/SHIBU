import type { BrandKit, CarouselProject } from '../types/shibui';

const STORAGE_KEY = 'shibui_guest_project_v1';
const SAVED_META_KEY = 'shibui_guest_saved_at_v1';
const BRAND_KIT_KEY = 'shibui_brand_kit_v1';

export const DEFAULT_BRAND_KIT: BrandKit = {
  accountName: 'SHIBUI Studio',
  handle: '@shibui.studio',
  primaryColor: '#FAF9F6',
  secondaryColor: '#141413',
  accentColor: '#C84B31',
  headingFont: 'Playfair Display',
  bodyFont: 'Plus Jakarta Sans',
};

export function saveGuestProject(project: CarouselProject): boolean {
  try {
    const payload: CarouselProject = {
      ...project,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    window.localStorage.setItem(SAVED_META_KEY, payload.updatedAt);
    return true;
  } catch (err) {
    console.warn('No se pudo guardar localmente en localStorage:', err);
    return false;
  }
}

export function loadGuestProject(): CarouselProject | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CarouselProject;
    if (!parsed || !Array.isArray(parsed.slides) || parsed.slides.length === 0) {
      return null;
    }
    return parsed;
  } catch (err) {
    console.warn('Error al leer proyecto guardado localmente:', err);
    return null;
  }
}

export function saveBrandKit(kit: BrandKit): boolean {
  try {
    window.localStorage.setItem(BRAND_KIT_KEY, JSON.stringify(kit));
    return true;
  } catch (err) {
    console.warn('No se pudo guardar el kit de marca:', err);
    return false;
  }
}

export function loadBrandKit(): BrandKit {
  try {
    const raw = window.localStorage.getItem(BRAND_KIT_KEY);
    if (!raw) return DEFAULT_BRAND_KIT;
    const parsed = JSON.parse(raw) as Partial<BrandKit>;
    return {
      accountName:
        typeof parsed.accountName === 'string' && parsed.accountName.trim()
          ? parsed.accountName
          : DEFAULT_BRAND_KIT.accountName,
      handle:
        typeof parsed.handle === 'string' && parsed.handle.trim()
          ? parsed.handle
          : DEFAULT_BRAND_KIT.handle,
      primaryColor:
        typeof parsed.primaryColor === 'string' && /^#[0-9A-Fa-f]{6}$/.test(parsed.primaryColor)
          ? parsed.primaryColor
          : DEFAULT_BRAND_KIT.primaryColor,
      secondaryColor:
        typeof parsed.secondaryColor === 'string' && /^#[0-9A-Fa-f]{6}$/.test(parsed.secondaryColor)
          ? parsed.secondaryColor
          : DEFAULT_BRAND_KIT.secondaryColor,
      accentColor:
        typeof parsed.accentColor === 'string' && /^#[0-9A-Fa-f]{6}$/.test(parsed.accentColor)
          ? parsed.accentColor
          : DEFAULT_BRAND_KIT.accentColor,
      headingFont: parsed.headingFont || DEFAULT_BRAND_KIT.headingFont,
      bodyFont: parsed.bodyFont || DEFAULT_BRAND_KIT.bodyFont,
    };
  } catch {
    return DEFAULT_BRAND_KIT;
  }
}

export function isDarkHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.48;
}

export function getLastSavedTimestamp(): string | null {
  try {
    return window.localStorage.getItem(SAVED_META_KEY);
  } catch {
    return null;
  }
}

export function clearGuestProject(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.localStorage.removeItem(SAVED_META_KEY);
  } catch {
    // ignore storage errors
  }
}

export function formatSavedTime(iso: string | null): string {
  if (!iso) return 'Sin cambios';
  try {
    const date = new Date(iso);
    return date.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return 'Ahora';
  }
}
