import type { CarouselProject } from '../../types/shibui';
import { CAROUSEL_FORMATS } from '../../types/shibui';
import { SlideContent } from '../studio/SlideContent';

interface SlideMiniPreviewProps {
  project: CarouselProject;
  slideIndex: number;
  width: number;
  className?: string;
}

export function SlideMiniPreview({
  project,
  slideIndex,
  width,
  className = '',
}: SlideMiniPreviewProps) {
  const format = CAROUSEL_FORMATS[project.format];
  const scale = width / format.width;
  const height = Math.round(format.height * scale);

  return (
    <div
      className={`relative overflow-hidden bg-[#FFFFFF] shrink-0 ${className}`}
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      <div
        className="origin-top-left pointer-events-none"
        style={{
          width: `${format.width}px`,
          height: `${format.height}px`,
          transform: `scale(${scale})`,
        }}
      >
        <SlideContent project={project} slideIndex={slideIndex} />
      </div>
    </div>
  );
}
