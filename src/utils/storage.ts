import type { CarouselProject } from '../types/shibui';

const STORAGE_KEY = 'shibui_guest_project_v1';
const SAVED_META_KEY = 'shibui_guest_saved_at_v1';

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
