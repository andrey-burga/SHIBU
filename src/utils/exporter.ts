import { toPng } from 'html-to-image';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import type { CarouselProject } from '../types/shibui';
import { CAROUSEL_FORMATS } from '../types/shibui';
import { slugify } from './id';

async function waitForAssets(container: HTMLElement): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
  const imgs = Array.from(container.querySelectorAll('img'));
  await Promise.all(
    imgs.map((img) => {
      if (img.complete && img.naturalWidth > 0) return Promise.resolve();
      return new Promise<void>((resolve) => {
        const timer = window.setTimeout(resolve, 4000);
        img.addEventListener(
          'load',
          () => {
            window.clearTimeout(timer);
            resolve();
          },
          { once: true }
        );
        img.addEventListener(
          'error',
          () => {
            window.clearTimeout(timer);
            resolve();
          },
          { once: true }
        );
      });
    })
  );
  // Allow one animation frame so fonts and styles settle before rasterization
  await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
}

export interface ExportOptions {
  project: CarouselProject;
  slideNodes: (HTMLElement | null)[];
  pixelRatio?: number;
  onProgress?: (current: number, total: number) => void;
}

export async function exportCarouselAsZip({
  project,
  slideNodes,
  pixelRatio = 1,
  onProgress,
}: ExportOptions): Promise<{ count: number; filename: string }> {
  const format = CAROUSEL_FORMATS[project.format];
  const zip = new JSZip();
  const folderName = slugify(project.title);
  const validNodes = slideNodes.filter((n): n is HTMLElement => Boolean(n));
  const total = validNodes.length;

  if (total === 0) {
    throw new Error('No se encontraron diapositivas para exportar.');
  }

  for (let i = 0; i < total; i++) {
    const node = validNodes[i];
    onProgress?.(i + 1, total);
    await waitForAssets(node);

    const dataUrl = await toPng(node, {
      cacheBust: true,
      width: format.width,
      height: format.height,
      pixelRatio,
      canvasWidth: format.width * pixelRatio,
      canvasHeight: format.height * pixelRatio,
      style: {
        transform: 'none',
        transformOrigin: 'top left',
      },
      filter: (el) => {
        if (el instanceof HTMLElement && el.dataset.exportIgnore === 'true') {
          return false;
        }
        return true;
      },
    });

    const base64 = dataUrl.split(',')[1];
    const index = String(i + 1).padStart(2, '0');
    const labelSlug = slugify(project.slides[i]?.label || `diapositiva-${index}`);
    zip.file(`${index}-${labelSlug}.png`, base64, { base64: true });
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  const filename = `${folderName}-${project.format.replace(':', 'x')}.zip`;
  saveAs(blob, filename);

  return { count: total, filename };
}

export async function exportSingleSlideAsPng(
  node: HTMLElement,
  project: CarouselProject,
  slideIndex: number,
  pixelRatio = 1
): Promise<string> {
  const format = CAROUSEL_FORMATS[project.format];
  await waitForAssets(node);

  const dataUrl = await toPng(node, {
    cacheBust: true,
    width: format.width,
    height: format.height,
    pixelRatio,
    canvasWidth: format.width * pixelRatio,
    canvasHeight: format.height * pixelRatio,
    style: {
      transform: 'none',
      transformOrigin: 'top left',
    },
    filter: (el) => {
      if (el instanceof HTMLElement && el.dataset.exportIgnore === 'true') {
        return false;
      }
      return true;
    },
  });

  const index = String(slideIndex + 1).padStart(2, '0');
  const filename = `${slugify(project.title)}-${index}.png`;
  saveAs(dataUrl, filename);
  return filename;
}
