import type { CanvasElement, Slide } from '../types/shibui';

export interface ProjectedElement {
  element: CanvasElement;
  localX: number;
  isFromOtherSlide: boolean;
  ownerSlideIndex: number;
}

/**
 * Returns all elements visible within a slide frame [slideIndex * slideWidth, (slideIndex + 1) * slideWidth],
 * including panoramic elements anchored on neighboring slides that cross the seam.
 */
export function getProjectedElementsForSlide(
  slides: Slide[],
  slideIndex: number,
  slideWidth: number
): ProjectedElement[] {
  const frameStart = slideIndex * slideWidth;
  const frameEnd = frameStart + slideWidth;
  const results: ProjectedElement[] = [];

  for (let ownerIdx = 0; ownerIdx < slides.length; ownerIdx++) {
    const ownerSlide = slides[ownerIdx];
    const ownerStart = ownerIdx * slideWidth;

    for (const el of ownerSlide.elements) {
      const globalX = ownerStart + el.x;
      const globalEnd = globalX + el.width;

      // Small margin to handle rotated bounding boxes cleanly
      const rotPad = el.rotation !== 0 ? Math.max(el.width, el.height) * 0.25 : 0;

      if (globalEnd + rotPad > frameStart && globalX - rotPad < frameEnd) {
        results.push({
          element: el,
          localX: globalX - frameStart,
          isFromOtherSlide: ownerIdx !== slideIndex,
          ownerSlideIndex: ownerIdx,
        });
      }
    }
  }

  return results.sort((a, b) => a.element.zIndex - b.element.zIndex);
}

/**
 * Finds the slide index that owns a given global X coordinate center point.
 */
export function clampSlideIndexForGlobalX(globalCenterX: number, slideWidth: number, slideCount: number): number {
  const raw = Math.floor(globalCenterX / slideWidth);
  return Math.max(0, Math.min(slideCount - 1, raw));
}
