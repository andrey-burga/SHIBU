import { toJpeg, toPng } from 'html-to-image';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import type { CarouselProject, ExportFormat } from '../types/shibui';
import { CAROUSEL_FORMATS } from '../types/shibui';
import { slugify } from './id';
import { isDarkHex } from './storage';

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
  await new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
  );
}

async function applyEditorialWatermark(
  dataUrl: string,
  width: number,
  height: number,
  slideBackground: string,
  exportFormat: ExportFormat,
  jpegQuality: number
): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);

      const darkBg = isDarkHex(slideBackground);
      const label = 'Hecho con SHIBUI';
      const fontSize = Math.round(Math.max(16, width * 0.0175));
      const padX = Math.round(fontSize * 0.65);
      const padY = Math.round(fontSize * 0.35);
      const marginRight = Math.round(width * 0.036);
      const marginBottom = Math.round(height * 0.026);

      ctx.save();
      ctx.font = `500 ${fontSize}px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif`;
      const textWidth = ctx.measureText(label).width;
      const boxW = textWidth + padX * 2;
      const boxH = fontSize + padY * 2;
      const boxX = width - marginRight - boxW;
      const boxY = height - marginBottom - boxH;

      // Subtle translucent pill scrim for effortless legibility on light, dark, or photo edges
      ctx.globalAlpha = 0.45;
      ctx.fillStyle = darkBg ? 'rgba(20, 20, 19, 0.52)' : 'rgba(250, 249, 246, 0.65)';
      ctx.beginPath();
      const radius = boxH / 2;
      ctx.moveTo(boxX + radius, boxY);
      ctx.arcTo(boxX + boxW, boxY, boxX + boxW, boxY + boxH, radius);
      ctx.arcTo(boxX + boxW, boxY + boxH, boxX, boxY + boxH, radius);
      ctx.arcTo(boxX, boxY + boxH, boxX, boxY, radius);
      ctx.arcTo(boxX, boxY, boxX + boxW, boxY, radius);
      ctx.closePath();
      ctx.fill();

      ctx.globalAlpha = 0.62;
      ctx.fillStyle = darkBg ? '#FAF9F6' : '#141413';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, boxX + padX, boxY + boxH / 2 + 0.5);
      ctx.restore();

      if (exportFormat === 'jpg') {
        resolve(canvas.toDataURL('image/jpeg', jpegQuality));
      } else {
        resolve(canvas.toDataURL('image/png'));
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

export interface ExportOptions {
  project: CarouselProject;
  slideNodes: (HTMLElement | null)[];
  pixelRatio?: number;
  exportFormat?: ExportFormat;
  jpegQuality?: number;
  includeWatermark?: boolean;
  onProgress?: (current: number, total: number) => void;
}

export async function exportCarouselAsZip({
  project,
  slideNodes,
  pixelRatio = 1,
  exportFormat = 'png',
  jpegQuality = 0.92,
  includeWatermark = false,
  onProgress,
}: ExportOptions): Promise<{ count: number; filename: string; format: ExportFormat }> {
  const format = CAROUSEL_FORMATS[project.format];
  const zip = new JSZip();
  const folderName = slugify(project.title);
  const validNodes = slideNodes.filter((n): n is HTMLElement => Boolean(n));
  const total = validNodes.length;

  if (total === 0) {
    throw new Error('No se encontraron diapositivas para exportar.');
  }

  const ext = exportFormat === 'jpg' ? 'jpg' : 'png';

  for (let i = 0; i < total; i++) {
    const node = validNodes[i];
    onProgress?.(i + 1, total);
    await waitForAssets(node);

    const commonOptions = {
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
      filter: (el: Node) => {
        if (el instanceof HTMLElement && el.dataset.exportIgnore === 'true') {
          return false;
        }
        return true;
      },
    };

    const rawDataUrl =
      exportFormat === 'jpg'
        ? await toJpeg(node, {
            ...commonOptions,
            quality: jpegQuality,
            backgroundColor: project.slides[i]?.backgroundColor || '#FFFFFF',
          })
        : await toPng(node, commonOptions);

    const finalDataUrl = includeWatermark
      ? await applyEditorialWatermark(
          rawDataUrl,
          format.width * pixelRatio,
          format.height * pixelRatio,
          project.slides[i]?.backgroundColor || '#FAF9F6',
          exportFormat,
          jpegQuality
        )
      : rawDataUrl;

    const base64 = finalDataUrl.split(',')[1];
    const index = String(i + 1).padStart(2, '0');
    const labelSlug = slugify(project.slides[i]?.label || `diapositiva-${index}`);
    zip.file(`${index}-${labelSlug}.${ext}`, base64, { base64: true });
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  const suffix = pixelRatio > 1 ? `-${pixelRatio}x` : '';
  const filename = `${folderName}-${project.format.replace(':', 'x')}${suffix}-${ext}.zip`;
  saveAs(blob, filename);

  return { count: total, filename, format: exportFormat };
}

export async function exportSingleSlideAsPng(
  node: HTMLElement,
  project: CarouselProject,
  slideIndex: number,
  pixelRatio = 1,
  exportFormat: ExportFormat = 'png',
  jpegQuality = 0.92,
  includeWatermark = false
): Promise<string> {
  const format = CAROUSEL_FORMATS[project.format];
  await waitForAssets(node);

  const commonOptions = {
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
    filter: (el: Node) => {
      if (el instanceof HTMLElement && el.dataset.exportIgnore === 'true') {
        return false;
      }
      return true;
    },
  };

  const rawDataUrl =
    exportFormat === 'jpg'
      ? await toJpeg(node, {
          ...commonOptions,
          quality: jpegQuality,
          backgroundColor: project.slides[slideIndex]?.backgroundColor || '#FFFFFF',
        })
      : await toPng(node, commonOptions);

  const finalDataUrl = includeWatermark
    ? await applyEditorialWatermark(
        rawDataUrl,
        format.width * pixelRatio,
        format.height * pixelRatio,
        project.slides[slideIndex]?.backgroundColor || '#FAF9F6',
        exportFormat,
        jpegQuality
      )
    : rawDataUrl;

  const ext = exportFormat === 'jpg' ? 'jpg' : 'png';
  const index = String(slideIndex + 1).padStart(2, '0');
  const filename = `${slugify(project.title)}-${index}.${ext}`;
  saveAs(finalDataUrl, filename);
  return filename;
}
