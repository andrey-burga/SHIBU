import { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Send,
  X,
} from 'lucide-react';
import type { BrandKit, CarouselProject } from '../../types/shibui';
import { CAROUSEL_FORMATS } from '../../types/shibui';
import { SlideContent } from './SlideContent';

interface PreviewModalProps {
  open: boolean;
  onClose: () => void;
  project: CarouselProject;
  initialSlideIndex: number;
  brandKit?: BrandKit;
}

export function PreviewModal({
  open,
  onClose,
  project,
  initialSlideIndex,
  brandKit,
}: PreviewModalProps) {
  const [currentIndex, setCurrentIndex] = useState(initialSlideIndex);
  const swipeStartXRef = useRef<number | null>(null);
  const swipeDeltaRef = useRef(0);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);

  const total = project.slides.length;
  const format = CAROUSEL_FORMATS[project.format];
  const isStory = project.format === '9:16';

  useEffect(() => {
    if (open) {
      setCurrentIndex(Math.min(Math.max(0, initialSlideIndex), Math.max(0, total - 1)));
      setDragOffsetPx(0);
    }
  }, [open, initialSlideIndex, total]);

  const goPrev = () => setCurrentIndex((i) => Math.max(0, i - 1));
  const goNext = () => setCurrentIndex((i) => Math.min(total - 1, i + 1));

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopPropagation();
        setCurrentIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopPropagation();
        setCurrentIndex((i) => Math.min(total - 1, i + 1));
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [open, onClose, total]);

  if (!open) return null;

  const rawHandle = (brandKit?.handle || '@shibui.studio').trim();
  const handle = rawHandle.startsWith('@') ? rawHandle.slice(1) : rawHandle;
  const accountInitial = (brandKit?.accountName || handle || 'S').trim().charAt(0).toUpperCase();

  // Compute responsive display width that comfortably fits desktop & laptop viewports
  const frameWidth = isStory ? 316 : 380;
  const scale = frameWidth / format.width;
  const frameHeight = Math.round(format.height * scale);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartXRef.current = e.clientX;
    swipeDeltaRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartXRef.current === null) return;
    const delta = e.clientX - swipeStartXRef.current;
    swipeDeltaRef.current = delta;
    // Slight resistance at edges
    const atEdge = (currentIndex === 0 && delta > 0) || (currentIndex === total - 1 && delta < 0);
    setDragOffsetPx(atEdge ? delta * 0.22 : delta);
  };

  const finishSwipe = (tapXRelative?: number) => {
    const startX = swipeStartXRef.current;
    if (startX === null) return;
    const delta = swipeDeltaRef.current;
    swipeStartXRef.current = null;
    swipeDeltaRef.current = 0;
    setDragOffsetPx(0);

    if (delta <= -44) {
      goNext();
    } else if (delta >= 44) {
      goPrev();
    } else if (isStory && typeof tapXRelative === 'number') {
      // Story tap navigation (left 35% previous, right 65% next)
      if (tapXRelative < 0.35) goPrev();
      else goNext();
    }
  };

  return (
    <div
      className="shibui-modal-backdrop fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#141413]/72 backdrop-blur-[3px] p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Vista previa interactiva de Instagram"
      onClick={onClose}
    >
      {/* Top quiet header */}
      <div
        className="w-full max-w-2xl flex items-center justify-between text-[#FAF9F6] mb-3 px-1 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-xs font-medium tracking-[0.06em] uppercase text-[#FAF9F6]">
            {isStory ? 'Vista previa · Historia 9:16' : 'Vista previa · Carrusel 4:5'}
          </span>
          <span className="text-xs font-mono tabular-nums text-[#C7C3BA]">
            {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar vista previa"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-[#FAF9F6]/85 hover:text-[#FAF9F6] hover:bg-white/10 transition-colors cursor-pointer"
        >
          <span>Cerrar</span>
          <X className="w-4 h-4" strokeWidth={1.75} />
        </button>
      </div>

      {/* Main mockup + side arrow controls */}
      <div
        className="shibui-modal-card flex items-center justify-center gap-3 sm:gap-5 max-h-[calc(100vh-110px)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={goPrev}
          disabled={currentIndex === 0}
          aria-label="Diapositiva anterior"
          className="w-10 h-10 shrink-0 flex items-center justify-center border border-white/20 bg-[#141413]/70 text-[#FAF9F6] hover:bg-[#FAF9F6] hover:text-[#141413] disabled:opacity-25 disabled:hover:bg-[#141413]/70 disabled:hover:text-[#FAF9F6] transition-colors cursor-pointer disabled:cursor-default"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
        </button>

        {isStory ? (
          /* Instagram 9:16 Story Frame */
          <div
            className="relative overflow-hidden bg-[#111111] shadow-[0_24px_70px_rgba(0,0,0,0.45)] border border-white/15 select-none shrink-0"
            style={{ width: `${frameWidth}px`, height: `${frameHeight}px`, borderRadius: '18px' }}
          >
            {/* Horizontal sliding story track */}
            <div
              className="flex h-full touch-pan-y cursor-grab active:cursor-grabbing"
              style={{
                width: `${total * frameWidth}px`,
                transform: `translate3d(${-currentIndex * frameWidth + dragOffsetPx}px, 0, 0)`,
                transition:
                  dragOffsetPx === 0
                    ? 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)'
                    : 'none',
              }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={(e) => {
                const rect = e.currentTarget.parentElement?.getBoundingClientRect();
                const rel = rect ? (e.clientX - rect.left) / rect.width : undefined;
                finishSwipe(rel);
              }}
              onPointerCancel={() => finishSwipe()}
              onPointerLeave={() => finishSwipe()}
            >
              {project.slides.map((slide, idx) => (
                <div
                  key={slide.id}
                  className="relative shrink-0 overflow-hidden"
                  style={{ width: `${frameWidth}px`, height: `${frameHeight}px` }}
                >
                  <div
                    className="origin-top-left pointer-events-none"
                    style={{
                      width: `${format.width}px`,
                      height: `${format.height}px`,
                      transform: `scale(${scale})`,
                    }}
                  >
                    <SlideContent project={project} slideIndex={idx} />
                  </div>
                </div>
              ))}
            </div>

            {/* Top story progress bars & profile chrome */}
            <div className="absolute top-0 left-0 right-0 pt-2.5 px-3 pb-6 bg-gradient-to-b from-black/50 to-transparent pointer-events-none">
              <div className="flex items-center gap-1 mb-2.5">
                {project.slides.map((s, idx) => (
                  <div key={s.id} className="h-[2px] flex-1 bg-white/35 overflow-hidden">
                    <div
                      className="h-full bg-white transition-all duration-300"
                      style={{
                        width: idx < currentIndex ? '100%' : idx === currentIndex ? '100%' : '0%',
                        opacity: idx === currentIndex ? 1 : idx < currentIndex ? 0.85 : 0,
                      }}
                    />
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-white">
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-editorial font-semibold shrink-0 border border-white/40"
                    style={{
                      backgroundColor: brandKit?.secondaryColor || '#141413',
                      color: brandKit?.primaryColor || '#FAF9F6',
                    }}
                  >
                    {accountInitial}
                  </div>
                  <span className="text-xs font-medium truncate">{handle}</span>
                  <span className="text-[11px] text-white/70 tabular-nums shrink-0">
                    {currentIndex + 1}/{total}
                  </span>
                </div>
                <MoreHorizontal className="w-4 h-4 text-white/85 shrink-0" />
              </div>
            </div>

            {/* Bottom story reply chrome */}
            <div className="absolute bottom-0 left-0 right-0 pt-8 pb-3 px-3 bg-gradient-to-t from-black/45 to-transparent pointer-events-none flex items-center gap-2.5">
              <div className="flex-1 h-9 rounded-full border border-white/55 px-3.5 flex items-center text-[11px] text-white/85">
                Enviar mensaje...
              </div>
              <Heart className="w-5 h-5 text-white shrink-0" strokeWidth={1.6} />
              <Send className="w-5 h-5 text-white shrink-0" strokeWidth={1.6} />
            </div>
          </div>
        ) : (
          /* Instagram 4:5 Feed Carousel Card */
          <div
            className="bg-[#FFFFFF] border border-[#E5E2DC] shadow-[0_24px_70px_rgba(0,0,0,0.4)] overflow-hidden shrink-0 select-none"
            style={{ width: `${frameWidth}px`, borderRadius: '6px' }}
          >
            {/* Post header */}
            <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-[#EFECE6]">
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-editorial font-semibold shrink-0 border border-[#E5E2DC]"
                  style={{
                    backgroundColor: brandKit?.secondaryColor || '#141413',
                    color: brandKit?.primaryColor || '#FAF9F6',
                  }}
                >
                  {accountInitial}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#141413] leading-tight truncate">
                    {handle}
                  </div>
                  <div className="text-[10px] text-[#6E6D6A] leading-tight truncate">
                    {brandKit?.accountName || 'Carrusel editorial'}
                  </div>
                </div>
              </div>
              <MoreHorizontal className="w-4 h-4 text-[#141413] shrink-0" strokeWidth={1.75} />
            </div>

            {/* Swipeable 4:5 media track */}
            <div
              className="relative overflow-hidden bg-[#F6F4F0] touch-pan-y cursor-grab active:cursor-grabbing"
              style={{ width: `${frameWidth}px`, height: `${frameHeight}px` }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={() => finishSwipe()}
              onPointerCancel={() => finishSwipe()}
              onPointerLeave={() => finishSwipe()}
            >
              <div
                className="flex h-full"
                style={{
                  width: `${total * frameWidth}px`,
                  transform: `translate3d(${-currentIndex * frameWidth + dragOffsetPx}px, 0, 0)`,
                  transition:
                    dragOffsetPx === 0
                      ? 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)'
                      : 'none',
                }}
              >
                {project.slides.map((slide, idx) => (
                  <div
                    key={slide.id}
                    className="relative shrink-0 overflow-hidden"
                    style={{ width: `${frameWidth}px`, height: `${frameHeight}px` }}
                  >
                    <div
                      className="origin-top-left pointer-events-none"
                      style={{
                        width: `${format.width}px`,
                        height: `${format.height}px`,
                        transform: `scale(${scale})`,
                      }}
                    >
                      <SlideContent project={project} slideIndex={idx} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Instagram-style carousel counter */}
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-[#141413]/75 text-[#FAF9F6] text-[10px] font-medium tabular-nums pointer-events-none">
                {currentIndex + 1}/{total}
              </div>
            </div>

            {/* Action bar + centered indicator dots */}
            <div className="px-3.5 pt-2.5 pb-3">
              <div className="relative flex items-center justify-between mb-2">
                <div className="flex items-center gap-3.5 text-[#141413]">
                  <Heart className="w-[18px] h-[18px]" strokeWidth={1.65} />
                  <MessageCircle className="w-[18px] h-[18px]" strokeWidth={1.65} />
                  <Send className="w-[18px] h-[18px]" strokeWidth={1.65} />
                </div>

                {/* Slide dots */}
                <div
                  className="flex items-center gap-1.5 absolute left-1/2 -translate-x-1/2"
                  role="tablist"
                  aria-label="Indicadores de diapositiva"
                >
                  {project.slides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === currentIndex}
                      aria-label={`Ir a diapositiva ${idx + 1}`}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === currentIndex
                          ? 'w-3.5 bg-[#141413]'
                          : 'w-1.5 bg-[#C7C2B8] hover:bg-[#6E6D6A]'
                      }`}
                    />
                  ))}
                </div>

                <Bookmark className="w-[18px] h-[18px] text-[#141413]" strokeWidth={1.65} />
              </div>

              <p className="text-[12px] text-[#141413] leading-snug line-clamp-1">
                <span className="font-semibold mr-1.5">{handle}</span>
                <span className="text-[#45433F]">{project.title}</span>
              </p>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={goNext}
          disabled={currentIndex === total - 1}
          aria-label="Siguiente diapositiva"
          className="w-10 h-10 shrink-0 flex items-center justify-center border border-white/20 bg-[#141413]/70 text-[#FAF9F6] hover:bg-[#FAF9F6] hover:text-[#141413] disabled:opacity-25 disabled:hover:bg-[#141413]/70 disabled:hover:text-[#FAF9F6] transition-colors cursor-pointer disabled:cursor-default"
        >
          <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
        </button>
      </div>

      {/* Bottom quiet helper */}
      <p className="mt-3 text-[11px] text-[#FAF9F6]/70">
        {isStory
          ? 'Toca los lados, desliza o usa las flechas del teclado para recorrer la historia.'
          : 'Desliza la imagen, haz clic en los puntos o usa las flechas del teclado.'}
      </p>
    </div>
  );
}
