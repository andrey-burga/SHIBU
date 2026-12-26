import {
  ChevronLeft,
  ChevronRight,
  Columns2,
  Copy,
  Grid3X3,
  Minus,
  Plus,
  Scan,
  Square,
  Trash2,
} from 'lucide-react';
import type { CarouselProject, ViewMode } from '../../types/shibui';
import { SlideMiniPreview } from '../landing/SlideMiniPreview';

interface StudioBottomBarProps {
  project: CarouselProject;
  activeSlideIndex: number;
  onSelectSlide: (index: number) => void;
  onAddSlide: () => void;
  onDuplicateSlide: (index: number) => void;
  onDeleteSlide: (index: number) => void;
  onMoveSlide: (index: number, direction: -1 | 1) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  zoom: number;
  onZoomChange: (zoom: number) => void;
  onFitZoom: () => void;
  showGuides: boolean;
  onToggleGuides: () => void;
  showSafeZones: boolean;
  onToggleSafeZones: () => void;
}

export function StudioBottomBar({
  project,
  activeSlideIndex,
  onSelectSlide,
  onAddSlide,
  onDuplicateSlide,
  onDeleteSlide,
  onMoveSlide,
  viewMode,
  onViewModeChange,
  zoom,
  onZoomChange,
  onFitZoom,
  showGuides,
  onToggleGuides,
  showSafeZones,
  onToggleSafeZones,
}: StudioBottomBarProps) {
  const thumbWidth = project.format === '9:16' ? 38 : 50;

  return (
    <footer className="h-[112px] bg-[#FFFFFF] border-t border-[#E5E2DC] px-4 flex items-center justify-between gap-4 shrink-0 z-20">
      {/* Left: View mode toggle & guides */}
      <div className="flex flex-col gap-1.5 shrink-0">
        <div className="flex items-center border border-[#E5E2DC] bg-[#FAF9F6] p-0.5">
          <button
            type="button"
            onClick={() => onViewModeChange('continuous')}
            title="Vista continua / panorámica"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
              viewMode === 'continuous'
                ? 'bg-[#141413] text-[#FAF9F6]'
                : 'text-[#6E6D6A] hover:text-[#141413]'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" strokeWidth={1.6} />
            <span className="hidden xl:inline">Continua</span>
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('focused')}
            title="Vista enfocada"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
              viewMode === 'focused'
                ? 'bg-[#141413] text-[#FAF9F6]'
                : 'text-[#6E6D6A] hover:text-[#141413]'
            }`}
          >
            <Square className="w-3.5 h-3.5" strokeWidth={1.6} />
            <span className="hidden xl:inline">Enfocada</span>
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleGuides}
            title="Mostrar guías de márgenes y ejes"
            className={`flex-1 inline-flex items-center justify-center gap-1 px-2 py-1 text-[11px] border transition-colors cursor-pointer whitespace-nowrap ${
              showGuides
                ? 'border-[#C84B31] text-[#C84B31] bg-[#C84B31]/5'
                : 'border-[#E5E2DC] text-[#6E6D6A] hover:text-[#141413]'
            }`}
          >
            <Grid3X3 className="w-3 h-3 shrink-0" strokeWidth={1.6} />
            <span>Guías</span>
          </button>
          <button
            type="button"
            onClick={onToggleSafeZones}
            title="Zonas seguras de Instagram (9:16 y 4:5)"
            className={`flex-1 inline-flex items-center justify-center gap-1 px-2 py-1 text-[11px] border transition-colors cursor-pointer whitespace-nowrap ${
              showSafeZones
                ? 'border-[#C84B31] text-[#C84B31] bg-[#C84B31]/5'
                : 'border-[#E5E2DC] text-[#6E6D6A] hover:text-[#141413]'
            }`}
          >
            <Scan className="w-3 h-3 shrink-0" strokeWidth={1.6} />
            <span>Zonas IG</span>
          </button>
        </div>
      </div>

      {/* Center: Filmstrip of slides */}
      <div className="flex-1 flex items-center gap-2.5 overflow-x-auto shibui-scroll py-2 px-1 min-w-0">
        {project.slides.map((slide, idx) => {
          const isActive = idx === activeSlideIndex;
          return (
            <div key={slide.id} className="group relative flex flex-col items-center shrink-0">
              <button
                type="button"
                onClick={() => onSelectSlide(idx)}
                className={`relative border transition-all cursor-pointer overflow-hidden ${
                  isActive
                    ? 'border-[#141413] ring-1 ring-[#141413]'
                    : 'border-[#E5E2DC] hover:border-[#6E6D6A]'
                }`}
              >
                <SlideMiniPreview project={project} slideIndex={idx} width={thumbWidth} />
              </button>

              <div className="mt-1 flex items-center gap-1 text-[10px] text-[#6E6D6A] tabular-nums">
                <span className={isActive ? 'text-[#141413] font-semibold' : ''}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Hover quick controls */}
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 hidden group-hover:flex items-center bg-[#141413] text-[#FAF9F6] shadow-sm z-10">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onMoveSlide(idx, -1);
                  }}
                  disabled={idx === 0}
                  title="Mover izquierda"
                  className="p-1 hover:bg-[#2F2E2B] disabled:opacity-30 cursor-pointer disabled:cursor-default"
                >
                  <ChevronLeft className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDuplicateSlide(idx);
                  }}
                  title="Duplicar diapositiva"
                  className="p-1 hover:bg-[#2F2E2B] cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteSlide(idx);
                  }}
                  disabled={project.slides.length <= 1}
                  title="Eliminar diapositiva"
                  className="p-1 hover:bg-[#C84B31] disabled:opacity-30 cursor-pointer disabled:cursor-default"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onMoveSlide(idx, 1);
                  }}
                  disabled={idx === project.slides.length - 1}
                  title="Mover derecha"
                  className="p-1 hover:bg-[#2F2E2B] disabled:opacity-30 cursor-pointer disabled:cursor-default"
                >
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          );
        })}

        <button
          type="button"
          onClick={onAddSlide}
          title="Añadir nueva diapositiva"
          className="flex flex-col items-center justify-center border border-dashed border-[#C7C2B8] bg-[#FAF9F6] hover:border-[#141413] text-[#6E6D6A] hover:text-[#141413] transition-colors shrink-0 cursor-pointer self-start"
          style={{
            width: `${thumbWidth}px`,
            height: `${Math.round(
              thumbWidth * (project.format === '9:16' ? 1920 / 1080 : 1350 / 1080)
            )}px`,
          }}
        >
          <Plus className="w-4 h-4" strokeWidth={1.6} />
        </button>
      </div>

      {/* Right: Zoom controls */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => onZoomChange(Math.max(0.15, Number((zoom - 0.08).toFixed(2))))}
          aria-label="Alejar lienzo"
          className="w-7 h-7 flex items-center justify-center border border-[#E5E2DC] text-[#141413] hover:bg-[#F6F4F0] transition-colors cursor-pointer"
        >
          <Minus className="w-3.5 h-3.5" strokeWidth={1.6} />
        </button>
        <button
          type="button"
          onClick={onFitZoom}
          title="Ajustar zoom al espacio visible"
          className="px-2 h-7 text-[11px] font-mono tabular-nums text-[#141413] border border-[#E5E2DC] hover:bg-[#F6F4F0] transition-colors cursor-pointer min-w-[48px]"
        >
          {Math.round(zoom * 100)}%
        </button>
        <button
          type="button"
          onClick={() => onZoomChange(Math.min(1.2, Number((zoom + 0.08).toFixed(2))))}
          aria-label="Acercar lienzo"
          className="w-7 h-7 flex items-center justify-center border border-[#E5E2DC] text-[#141413] hover:bg-[#F6F4F0] transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" strokeWidth={1.6} />
        </button>
      </div>
    </footer>
  );
}
