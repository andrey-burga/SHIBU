import { forwardRef } from 'react';
import type { CarouselProject } from '../../types/shibui';
import { CAROUSEL_FORMATS } from '../../types/shibui';
import { getProjectedElementsForSlide } from '../../utils/panorama';
import { isDarkHex } from '../../utils/storage';
import { SlideElementRenderer } from './SlideElementRenderer';

interface SlideContentProps {
  project: CarouselProject;
  slideIndex: number;
  className?: string;
  showGridGuides?: boolean;
  exportWatermark?: boolean;
}

/**
 * Pure, pixel-accurate 1080×H slide renderer used for offscreen high-resolution PNG export
 * and miniature previews. Renders neighboring panoramic elements seamlessly clipped to the slide frame.
 */
export const SlideContent = forwardRef<HTMLDivElement, SlideContentProps>(function SlideContent(
  { project, slideIndex, className = '', showGridGuides = false, exportWatermark = false },
  ref
) {
  const format = CAROUSEL_FORMATS[project.format];
  const slide = project.slides[slideIndex];
  if (!slide) return null;

  const projected = getProjectedElementsForSlide(project.slides, slideIndex, format.width);
  const darkBg = isDarkHex(slide.backgroundColor);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden select-none ${slide.paperTexture ? 'shibui-paper-grain' : ''} ${className}`}
      style={{
        width: `${format.width}px`,
        height: `${format.height}px`,
        backgroundColor: slide.backgroundColor,
      }}
    >
      {showGridGuides && (
        <div
          data-export-ignore="true"
          className="absolute inset-0 pointer-events-none z-50"
        >
          <div
            className="absolute top-0 bottom-0 left-[84px] right-[84px] border-x border-dashed border-[#C84B31]/25"
          />
          <div
            className="absolute top-0 bottom-0 left-1/2 w-px bg-[#C84B31]/20"
          />
          <div
            className="absolute left-0 right-0 top-1/2 h-px bg-[#C84B31]/20"
          />
        </div>
      )}

      {projected.map(({ element, localX }) => (
        <div
          key={`${element.id}_${slideIndex}`}
          style={{
            position: 'absolute',
            left: `${localX}px`,
            top: `${element.y}px`,
            width: `${element.width}px`,
            height: `${element.height}px`,
            opacity: element.opacity,
            zIndex: element.zIndex,
            transform: element.rotation ? `rotate(${element.rotation}deg)` : undefined,
            transformOrigin: 'center center',
          }}
        >
          <SlideElementRenderer element={element} />
        </div>
      ))}

      {project.autoPagination && (
        <div
          className="absolute left-[68px] right-[68px] bottom-[52px] flex items-center justify-between pointer-events-none z-[900]"
          style={{
            color: darkBg
              ? '#FAF9F6'
              : project.brandKit?.secondaryColor || '#141413',
            opacity: 0.72,
          }}
        >
          <span
            className="font-mono tabular-nums tracking-[0.08em]"
            style={{ fontSize: '23px' }}
          >
            {String(slideIndex + 1).padStart(2, '0')} /{' '}
            {String(project.slides.length).padStart(2, '0')}
          </span>
          {slideIndex < project.slides.length - 1 && (
            <span
              className="leading-none"
              style={{
                fontSize: '30px',
                color: project.brandKit?.accentColor || (darkBg ? '#FAF9F6' : '#141413'),
              }}
            >
              →
            </span>
          )}
        </div>
      )}

      {exportWatermark && (
        <div
          className="absolute bottom-6 right-8 pointer-events-none z-[999] font-editorial tracking-[0.2em]"
          style={{
            fontSize: '18px',
            color: darkBg ? '#FAF9F6' : '#141413',
            opacity: 0.42,
          }}
        >
          SHIBUI
        </div>
      )}
    </div>
  );
});
