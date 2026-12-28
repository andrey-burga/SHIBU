import { useRef, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowUp,
  Copy,
  Download,
  Image as ImageIcon,
  Italic,
  Layers,
  Loader2,
  Shapes,
  Sparkles,
  Trash2,
  Type,
  Upload,
} from 'lucide-react';
import { resolveImageFileSrc } from '../../utils/imageUpload';
import type {
  CanvasElement,
  CarouselProject,
  FontFamilyOption,
  FormatId,
  ImageElement,
  ShapeElement,
  StickerElement,
  TextAlign,
  TextElement,
} from '../../types/shibui';
import {
  CAROUSEL_FORMATS,
  EDITORIAL_SWATCHES,
  FONT_OPTIONS,
} from '../../types/shibui';

interface StudioInspectorProps {
  project: CarouselProject;
  activeSlideIndex: number;
  selectedElement: CanvasElement | null;
  onSelectElement: (id: string | null) => void;
  onUpdateElement: (elementId: string, patch: Partial<CanvasElement>) => void;
  onDuplicateElement: (elementId: string) => void;
  onDeleteElement: (elementId: string) => void;
  onLayerAction: (
    elementId: string,
    action: 'front' | 'back' | 'forward' | 'backward'
  ) => void;
  onAlignElement: (
    elementId: string,
    align: 'left' | 'center' | 'right' | 'top' | 'middle' | 'bottom'
  ) => void;
  onUpdateSlideBg: (color: string, texture?: boolean) => void;
  onUpdateSlideLabel: (label: string) => void;
  onChangeFormat: (format: FormatId) => void;
  onExportCurrentSlide: () => void;
  isProUser?: boolean;
  onNotify?: (message: string, isError?: boolean) => void;
  onToggleAutoPagination: () => void;
}

function getElementIcon(el: CanvasElement) {
  if (el.type === 'text') return Type;
  if (el.type === 'image') return ImageIcon;
  if (el.type === 'shape') return Shapes;
  return Sparkles;
}

function getElementSummary(el: CanvasElement): string {
  if (el.type === 'text') {
    const clean = el.content.replace(/\s+/g, ' ').trim();
    return clean.slice(0, 22) || 'Texto';
  }
  if (el.type === 'image') return el.alt || 'Imagen';
  if (el.type === 'shape') {
    const map = {
      rect: 'Rectángulo',
      circle: 'Círculo',
      frame: 'Marco',
      'line-h': 'Línea horizontal',
      'line-v': 'Línea vertical',
    };
    return map[el.shape];
  }
  if (el.variant === 'washi-tape') return 'Cinta washi';
  if (el.variant === 'doodle-arrow') return 'Flecha curva';
  if (el.variant === 'doodle-star') return 'Estrellita';
  if (el.variant === 'doodle-heart') return 'Corazón';
  return el.label || 'Etiqueta';
}

export function StudioInspector({
  project,
  activeSlideIndex,
  selectedElement,
  onSelectElement,
  onUpdateElement,
  onDuplicateElement,
  onDeleteElement,
  onLayerAction,
  onAlignElement,
  onUpdateSlideBg,
  onUpdateSlideLabel,
  onChangeFormat,
  onExportCurrentSlide,
  isProUser = false,
  onNotify,
  onToggleAutoPagination,
}: StudioInspectorProps) {
  const activeSlide = project.slides[activeSlideIndex];
  if (!activeSlide) return null;

  const sortedLayers = [...activeSlide.elements].sort((a, b) => b.zIndex - a.zIndex);

  return (
    <aside className="hidden lg:flex w-[276px] xl:w-[292px] border-l border-[#E5E2DC] bg-[#FFFFFF] flex-col shrink-0 z-20 overflow-hidden">
      <div className="px-4 py-3 border-b border-[#E5E2DC] flex items-center justify-between">
        <h2 className="text-xs font-semibold text-[#141413]">
          {selectedElement
            ? selectedElement.type === 'text'
              ? 'Propiedades de texto'
              : selectedElement.type === 'image'
              ? 'Propiedades de imagen'
              : selectedElement.type === 'shape'
              ? 'Propiedades de forma'
              : 'Etiqueta editorial'
            : `Diapositiva ${String(activeSlideIndex + 1).padStart(2, '0')}`}
        </h2>
        {selectedElement && (
          <button
            type="button"
            onClick={() => onSelectElement(null)}
            className="text-[11px] text-[#6E6D6A] hover:text-[#141413] cursor-pointer"
          >
            Capas
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto shibui-scroll p-4 space-y-5">
        {!selectedElement ? (
          <>
            <div className="space-y-3">
              <label className="block">
                <span className="text-[11px] text-[#6E6D6A] block mb-1.5">
                  Nombre de diapositiva
                </span>
                <input
                  type="text"
                  value={activeSlide.label}
                  onChange={(e) => onUpdateSlideLabel(e.target.value)}
                  className="w-full px-2.5 py-2 text-xs border border-[#E5E2DC] bg-[#FAF9F6] text-[#141413] focus:outline-none focus:border-[#141413]"
                />
              </label>

              <div>
                <span className="text-[11px] text-[#6E6D6A] block mb-1.5">Formato</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['4:5', '9:16'] as FormatId[]).map((fid) => (
                    <button
                      key={fid}
                      type="button"
                      onClick={() => onChangeFormat(fid)}
                      className={`py-2 text-xs font-medium border tabular-nums transition-colors cursor-pointer ${
                        project.format === fid
                          ? 'bg-[#141413] text-[#FAF9F6] border-[#141413]'
                          : 'bg-[#FAF9F6] text-[#141413] border-[#E5E2DC] hover:border-[#141413]'
                      }`}
                    >
                      {fid}
                    </button>
                  ))}
                </div>
                <p className="text-[10px] text-[#6E6D6A] font-mono tabular-nums mt-1.5">
                  {CAROUSEL_FORMATS[project.format].width} ×{' '}
                  {CAROUSEL_FORMATS[project.format].height} px
                </p>
              </div>

              <div>
                <span className="text-[11px] text-[#6E6D6A] block mb-2">Fondo</span>
                <div className="grid grid-cols-6 gap-1.5">
                  {EDITORIAL_SWATCHES.map((swatch) => (
                    <button
                      key={swatch}
                      type="button"
                      onClick={() => onUpdateSlideBg(swatch, activeSlide.paperTexture)}
                      className={`h-7 border cursor-pointer ${
                        activeSlide.backgroundColor.toLowerCase() === swatch.toLowerCase()
                          ? 'border-[#C84B31] ring-1 ring-[#C84B31]'
                          : 'border-[#D4D0C8]'
                      }`}
                      style={{ backgroundColor: swatch }}
                      title={swatch}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[#E5E2DC] pt-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#141413] mb-3">
                <Layers className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>Capas ({sortedLayers.length})</span>
              </div>

              {sortedLayers.length === 0 ? (
                <p className="text-xs text-[#6E6D6A] leading-relaxed">
                  Esta diapositiva está vacía. Añade texto, fotos o elementos desde el panel izquierdo.
                </p>
              ) : (
                <div className="space-y-1">
                  {sortedLayers.map((el) => {
                    const Icon = getElementIcon(el);
                    return (
                      <button
                        key={el.id}
                        type="button"
                        onClick={() => onSelectElement(el.id)}
                        className="w-full px-2.5 py-2 flex items-center gap-2.5 text-left border border-transparent hover:border-[#E5E2DC] hover:bg-[#FAF9F6] transition-colors cursor-pointer"
                      >
                        <Icon className="w-3.5 h-3.5 text-[#6E6D6A] shrink-0" strokeWidth={1.6} />
                        <span className="text-xs text-[#141413] truncate flex-1">
                          {getElementSummary(el)}
                        </span>
                        <span className="text-[10px] font-mono text-[#9A9790] tabular-nums">
                          z{el.zIndex}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="border-t border-[#E5E2DC] pt-4">
              <label className="flex items-center justify-between gap-3 cursor-pointer mb-4">
                <div>
                  <div className="text-xs font-medium text-[#141413]">
                    Numeración y flecha automática
                  </div>
                  <div className="text-[10px] text-[#6E6D6A] mt-0.5 leading-snug">
                    «01 / N» y flecha → sutil en todo el carrusel
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={Boolean(project.autoPagination)}
                  onChange={onToggleAutoPagination}
                  className="w-4 h-4 accent-[#141413] cursor-pointer shrink-0"
                />
              </label>

              <button
                type="button"
                onClick={onExportCurrentSlide}
                className="w-full flex items-center justify-center gap-2 py-2.5 border border-[#E5E2DC] hover:border-[#141413] text-xs font-medium text-[#141413] transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>Descargar esta diapositiva PNG</span>
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Quick element actions */}
            <div className="flex items-center justify-between gap-1 pb-4 border-b border-[#E5E2DC]">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onLayerAction(selectedElement.id, 'forward')}
                  title="Traer adelante"
                  className="w-8 h-8 flex items-center justify-center border border-[#E5E2DC] hover:border-[#141413] text-[#141413] cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={() => onLayerAction(selectedElement.id, 'backward')}
                  title="Enviar atrás"
                  className="w-8 h-8 flex items-center justify-center border border-[#E5E2DC] hover:border-[#141413] text-[#141413] cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={() => onDuplicateElement(selectedElement.id)}
                  title="Duplicar (Ctrl+D)"
                  className="w-8 h-8 flex items-center justify-center border border-[#E5E2DC] hover:border-[#141413] text-[#141413] cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" strokeWidth={1.6} />
                </button>
              </div>
              <button
                type="button"
                onClick={() => onDeleteElement(selectedElement.id)}
                title="Eliminar elemento"
                className="w-8 h-8 flex items-center justify-center border border-[#E5E2DC] hover:border-[#C84B31] hover:text-[#C84B31] text-[#6E6D6A] cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" strokeWidth={1.6} />
              </button>
            </div>

            {/* Alignment strip */}
            <div>
              <span className="text-[11px] text-[#6E6D6A] block mb-1.5">Alinear en diapositiva</span>
              <div className="grid grid-cols-6 gap-1">
                {(
                  [
                    ['left', 'Izq'],
                    ['center', 'Cen'],
                    ['right', 'Der'],
                    ['top', 'Arr'],
                    ['middle', 'Med'],
                    ['bottom', 'Aba'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onAlignElement(selectedElement.id, key)}
                    className="py-1.5 text-[10px] border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] text-[#141413] cursor-pointer"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* TEXT INSPECTOR */}
            {selectedElement.type === 'text' && (
              <TextInspectorSection
                el={selectedElement}
                onChange={(patch) => onUpdateElement(selectedElement.id, patch)}
              />
            )}

            {/* IMAGE INSPECTOR */}
            {selectedElement.type === 'image' && (
              <ImageInspectorSection
                el={selectedElement}
                isProUser={isProUser}
                onNotify={onNotify}
                onChange={(patch) => onUpdateElement(selectedElement.id, patch)}
              />
            )}

            {/* SHAPE INSPECTOR */}
            {selectedElement.type === 'shape' && (
              <ShapeInspectorSection
                el={selectedElement}
                onChange={(patch) => onUpdateElement(selectedElement.id, patch)}
              />
            )}

            {/* STICKER INSPECTOR */}
            {selectedElement.type === 'sticker' && (
              <StickerInspectorSection
                el={selectedElement}
                onChange={(patch) => onUpdateElement(selectedElement.id, patch)}
              />
            )}

            {/* Position / Size / Rotation / Opacity */}
            <div className="border-t border-[#E5E2DC] pt-4 space-y-3">
              <span className="text-[11px] font-medium text-[#141413] block">
                Posición y escala
              </span>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    ['x', 'X'],
                    ['y', 'Y'],
                    ['width', 'Ancho'],
                    ['height', 'Alto'],
                  ] as const
                ).map(([field, label]) => (
                  <label key={field} className="block">
                    <span className="text-[10px] text-[#6E6D6A] block mb-1">{label}</span>
                    <input
                      type="number"
                      value={Math.round(selectedElement[field])}
                      onChange={(e) => {
                        const num = Number(e.target.value);
                        if (!Number.isNaN(num)) {
                          onUpdateElement(selectedElement.id, { [field]: num });
                        }
                      }}
                      className="w-full px-2 py-1.5 text-xs font-mono tabular-nums border border-[#E5E2DC] bg-[#FAF9F6] text-[#141413] focus:outline-none focus:border-[#141413]"
                    />
                  </label>
                ))}
              </div>

              <label className="block">
                <div className="flex justify-between text-[11px] text-[#6E6D6A] mb-1">
                  <span>Opacidad</span>
                  <span className="font-mono tabular-nums text-[#141413]">
                    {Math.round(selectedElement.opacity * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0.05}
                  max={1}
                  step={0.05}
                  value={selectedElement.opacity}
                  onChange={(e) =>
                    onUpdateElement(selectedElement.id, {
                      opacity: Number(e.target.value),
                    })
                  }
                  className="w-full accent-[#141413] cursor-pointer"
                />
              </label>

              <label className="block">
                <div className="flex justify-between text-[11px] text-[#6E6D6A] mb-1">
                  <span>Rotación</span>
                  <span className="font-mono tabular-nums text-[#141413]">
                    {selectedElement.rotation}°
                  </span>
                </div>
                <input
                  type="range"
                  min={-45}
                  max={45}
                  step={1}
                  value={selectedElement.rotation}
                  onChange={(e) =>
                    onUpdateElement(selectedElement.id, {
                      rotation: Number(e.target.value),
                    })
                  }
                  className="w-full accent-[#141413] cursor-pointer"
                />
              </label>

              <div className="grid grid-cols-2 gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() => onLayerAction(selectedElement.id, 'front')}
                  className="py-1.5 text-[11px] border border-[#E5E2DC] hover:border-[#141413] text-[#141413] cursor-pointer"
                >
                  Al frente
                </button>
                <button
                  type="button"
                  onClick={() => onLayerAction(selectedElement.id, 'back')}
                  className="py-1.5 text-[11px] border border-[#E5E2DC] hover:border-[#141413] text-[#141413] cursor-pointer"
                >
                  Al fondo
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}

function TextInspectorSection({
  el,
  onChange,
}: {
  el: TextElement;
  onChange: (patch: Partial<TextElement>) => void;
}) {
  return (
    <div className="space-y-3.5 border-t border-[#E5E2DC] pt-4">
      <label className="block">
        <span className="text-[11px] text-[#6E6D6A] block mb-1">Contenido</span>
        <textarea
          rows={3}
          value={el.content}
          onChange={(e) => onChange({ content: e.target.value })}
          className="w-full px-2.5 py-2 text-xs border border-[#E5E2DC] bg-[#FAF9F6] text-[#141413] focus:outline-none focus:border-[#141413] resize-y"
        />
      </label>

      <label className="block">
        <span className="text-[11px] text-[#6E6D6A] block mb-1">Tipografía</span>
        <select
          value={el.fontFamily}
          onChange={(e) => onChange({ fontFamily: e.target.value as FontFamilyOption })}
          className="w-full px-2.5 py-2 text-xs border border-[#E5E2DC] bg-[#FAF9F6] text-[#141413] focus:outline-none focus:border-[#141413] cursor-pointer"
        >
          {FONT_OPTIONS.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label} ({f.group})
            </option>
          ))}
        </select>
      </label>

      <div className="grid grid-cols-2 gap-2">
        <label className="block">
          <span className="text-[11px] text-[#6E6D6A] block mb-1">Tamaño (px)</span>
          <input
            type="number"
            min={12}
            max={260}
            value={el.fontSize}
            onChange={(e) => onChange({ fontSize: Math.max(12, Number(e.target.value) || 24) })}
            className="w-full px-2 py-1.5 text-xs font-mono tabular-nums border border-[#E5E2DC] bg-[#FAF9F6] text-[#141413]"
          />
        </label>

        <label className="block">
          <span className="text-[11px] text-[#6E6D6A] block mb-1">Peso</span>
          <select
            value={el.fontWeight}
            onChange={(e) =>
              onChange({ fontWeight: Number(e.target.value) as 400 | 500 | 600 | 700 })
            }
            className="w-full px-2 py-1.5 text-xs border border-[#E5E2DC] bg-[#FAF9F6] text-[#141413] cursor-pointer"
          >
            <option value={400}>Regular 400</option>
            <option value={500}>Medium 500</option>
            <option value={600}>SemiBold 600</option>
            <option value={700}>Bold 700</option>
          </select>
        </label>
      </div>

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center border border-[#E5E2DC] bg-[#FAF9F6]">
          {(
            [
              ['left', AlignLeft],
              ['center', AlignCenter],
              ['right', AlignRight],
            ] as [TextAlign, typeof AlignLeft][]
          ).map(([align, Icon]) => (
            <button
              key={align}
              type="button"
              onClick={() => onChange({ textAlign: align })}
              className={`w-9 h-8 flex items-center justify-center transition-colors cursor-pointer ${
                el.textAlign === align
                  ? 'bg-[#141413] text-[#FAF9F6]'
                  : 'text-[#6E6D6A] hover:text-[#141413]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            onChange({ fontStyle: el.fontStyle === 'italic' ? 'normal' : 'italic' })
          }
          title="Cursiva"
          className={`w-9 h-8 flex items-center justify-center border cursor-pointer ${
            el.fontStyle === 'italic'
              ? 'bg-[#141413] text-[#FAF9F6] border-[#141413]'
              : 'bg-[#FAF9F6] text-[#141413] border-[#E5E2DC]'
          }`}
        >
          <Italic className="w-3.5 h-3.5" strokeWidth={1.6} />
        </button>

        <button
          type="button"
          onClick={() =>
            onChange({
              textTransform: el.textTransform === 'uppercase' ? 'none' : 'uppercase',
            })
          }
          title="Mayúsculas"
          className={`px-2.5 h-8 text-[11px] font-medium border cursor-pointer ${
            el.textTransform === 'uppercase'
              ? 'bg-[#141413] text-[#FAF9F6] border-[#141413]'
              : 'bg-[#FAF9F6] text-[#141413] border-[#E5E2DC]'
          }`}
        >
          AA
        </button>
      </div>

      <label className="block">
        <div className="flex justify-between text-[11px] text-[#6E6D6A] mb-1">
          <span>Interlineado</span>
          <span className="font-mono tabular-nums text-[#141413]">
            {el.lineHeight.toFixed(2)}
          </span>
        </div>
        <input
          type="range"
          min={0.8}
          max={2.2}
          step={0.04}
          value={el.lineHeight}
          onChange={(e) => onChange({ lineHeight: Number(e.target.value) })}
          className="w-full accent-[#141413] cursor-pointer"
        />
      </label>

      <label className="block">
        <div className="flex justify-between text-[11px] text-[#6E6D6A] mb-1">
          <span>Tracking</span>
          <span className="font-mono tabular-nums text-[#141413]">
            {el.letterSpacing.toFixed(1)}px
          </span>
        </div>
        <input
          type="range"
          min={-5}
          max={10}
          step={0.2}
          value={el.letterSpacing}
          onChange={(e) => onChange({ letterSpacing: Number(e.target.value) })}
          className="w-full accent-[#141413] cursor-pointer"
        />
      </label>

      <div>
        <span className="text-[11px] text-[#6E6D6A] block mb-1.5">Color</span>
        <div className="grid grid-cols-6 gap-1.5 mb-2">
          {EDITORIAL_SWATCHES.map((swatch) => (
            <button
              key={swatch}
              type="button"
              onClick={() => onChange({ color: swatch })}
              className={`h-6 border cursor-pointer ${
                el.color.toLowerCase() === swatch.toLowerCase()
                  ? 'border-[#C84B31] ring-1 ring-[#C84B31]'
                  : 'border-[#D4D0C8]'
              }`}
              style={{ backgroundColor: swatch }}
            />
          ))}
        </div>
        <input
          type="color"
          value={el.color}
          onChange={(e) => onChange({ color: e.target.value })}
          className="w-full h-8 border border-[#E5E2DC] cursor-pointer"
        />
      </div>
    </div>
  );
}

function ImageInspectorSection({
  el,
  isProUser,
  onNotify,
  onChange,
}: {
  el: ImageElement;
  isProUser: boolean;
  onNotify?: (message: string, isError?: boolean) => void;
  onChange: (patch: Partial<ImageElement>) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [replacing, setReplacing] = useState(false);
  const [urlDraft, setUrlDraft] = useState('');

  const handleFileReplace = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onNotify?.('Selecciona un archivo de imagen válido (JPG, PNG, WebP).', true);
      return;
    }
    setReplacing(true);
    try {
      const src = await resolveImageFileSrc(file, isProUser, onNotify);
      onChange({
        src,
        alt: file.name.replace(/\.[^.]+$/, '') || el.alt,
      });
      if (!isProUser) {
        onNotify?.('Imagen reemplazada conservando posición y estilo.');
      }
    } catch {
      onNotify?.('No se pudo reemplazar la imagen.', true);
    } finally {
      setReplacing(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleApplyUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = urlDraft.trim();
    if (!cleaned) return;
    if (!/^https?:\/\//i.test(cleaned) && !cleaned.startsWith('/')) {
      onNotify?.('Introduce una URL válida que empiece con https://', true);
      return;
    }
    onChange({ src: cleaned });
    setUrlDraft('');
    onNotify?.('Imagen actualizada desde URL.');
  };

  return (
    <div className="space-y-3.5 border-t border-[#E5E2DC] pt-4">
      <div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileReplace}
          className="hidden"
        />
        <button
          type="button"
          disabled={replacing}
          onClick={() => fileInputRef.current?.click()}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 bg-[#111111] text-[#FAF9F6] text-xs font-medium hover:bg-[#2A2927] disabled:opacity-60 transition-colors cursor-pointer"
        >
          {replacing ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" strokeWidth={2} />
          ) : (
            <Upload className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
          )}
          <span>{replacing ? 'Reemplazando...' : 'Reemplazar imagen'}</span>
        </button>
        <p className="text-[10px] text-[#6E6D6A] mt-1.5 leading-snug">
          Conserva tamaño, posición, rotación, bordes y opacidad. También puedes soltar un archivo
          encima en el lienzo.
        </p>
      </div>

      <div>
        <span className="text-[11px] text-[#6E6D6A] block mb-1.5">Ajustar imagen al marco</span>
        <div className="grid grid-cols-2 gap-1.5">
          {(['cover', 'contain'] as const).map((fit) => (
            <button
              key={fit}
              type="button"
              onClick={() => onChange({ objectFit: fit })}
              className={`py-1.5 text-xs border transition-colors cursor-pointer ${
                el.objectFit === fit
                  ? 'bg-[#141413] text-[#FAF9F6] border-[#141413]'
                  : 'bg-[#FAF9F6] text-[#141413] border-[#E5E2DC] hover:border-[#141413]'
              }`}
            >
              {fit === 'cover' ? 'Llenar (cover)' : 'Encajar (contain)'}
            </button>
          ))}
        </div>
      </div>

      <label className="block">
        <div className="flex justify-between text-[11px] text-[#6E6D6A] mb-1">
          <span>Bordes redondeados</span>
          <span className="font-mono tabular-nums text-[#141413]">{el.borderRadius}px</span>
        </div>
        <input
          type="range"
          min={0}
          max={120}
          step={2}
          value={el.borderRadius}
          onChange={(e) => onChange({ borderRadius: Number(e.target.value) })}
          className="w-full accent-[#141413] cursor-pointer"
        />
      </label>

      <div>
        <span className="text-[11px] text-[#6E6D6A] block mb-1.5">Marco fotográfico</span>
        <div className="grid grid-cols-3 gap-1">
          {(
            [
              ['none', 'Limpio'],
              ['polaroid', 'Polaroid'],
              ['print', 'Impresión'],
            ] as const
          ).map(([val, label]) => {
            const active = (el.frameStyle || 'none') === val;
            return (
              <button
                key={val}
                type="button"
                onClick={() => onChange({ frameStyle: val })}
                className={`py-1.5 text-[11px] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#141413] text-[#FAF9F6] border-[#141413]'
                    : 'bg-[#FAF9F6] text-[#141413] border-[#E5E2DC] hover:border-[#141413]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {el.frameStyle === 'polaroid' && (
        <label className="block">
          <span className="text-[11px] text-[#6E6D6A] block mb-1">Pie de foto Polaroid</span>
          <input
            type="text"
            value={el.polaroidCaption || ''}
            onChange={(e) => onChange({ polaroidCaption: e.target.value })}
            placeholder="ej. domingo de luz cálida..."
            className="w-full px-2.5 py-1.5 text-xs border border-[#E5E2DC] bg-[#FAF9F6] text-[#141413] focus:outline-none focus:border-[#141413]"
          />
        </label>
      )}

      <div>
        <span className="text-[11px] text-[#6E6D6A] block mb-1.5">Sombra de capa</span>
        <div className="grid grid-cols-3 gap-1">
          {(
            [
              ['none', 'Ninguna'],
              ['soft', 'Suave'],
              ['deep', 'Profunda'],
            ] as const
          ).map(([val, label]) => {
            const active = (el.shadow || 'none') === val;
            return (
              <button
                key={val}
                type="button"
                onClick={() => onChange({ shadow: val })}
                className={`py-1.5 text-[11px] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#141413] text-[#FAF9F6] border-[#141413]'
                    : 'bg-[#FAF9F6] text-[#141413] border-[#E5E2DC] hover:border-[#141413]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <label className="flex items-center justify-between text-xs text-[#141413] cursor-pointer">
        <span>Escala de grises editorial</span>
        <input
          type="checkbox"
          checked={Boolean(el.grayscale)}
          onChange={(e) => onChange({ grayscale: e.target.checked })}
          className="w-4 h-4 accent-[#141413] cursor-pointer"
        />
      </label>

      <label className="block">
        <div className="flex justify-between text-[11px] text-[#6E6D6A] mb-1">
          <span>Tono cálido (sepia)</span>
          <span className="font-mono tabular-nums text-[#141413]">{el.sepia || 0}%</span>
        </div>
        <input
          type="range"
          min={0}
          max={80}
          step={5}
          value={el.sepia || 0}
          onChange={(e) => onChange({ sepia: Number(e.target.value) })}
          className="w-full accent-[#141413] cursor-pointer"
        />
      </label>

      <form onSubmit={handleApplyUrl} className="space-y-1.5">
        <span className="text-[11px] text-[#6E6D6A] block">Reemplazar por URL</span>
        <div className="flex items-center gap-1.5">
          <input
            type="text"
            value={urlDraft}
            onChange={(e) => setUrlDraft(e.target.value)}
            placeholder="https://..."
            className="flex-1 min-w-0 px-2.5 py-1.5 text-xs border border-[#E5E2DC] bg-[#FAF9F6] text-[#141413] focus:outline-none focus:border-[#141413]"
          />
          <button
            type="submit"
            className="px-2.5 py-1.5 text-[11px] font-medium border border-[#E5E2DC] bg-[#FFFFFF] text-[#141413] hover:border-[#141413] transition-colors cursor-pointer shrink-0"
          >
            Usar
          </button>
        </div>
      </form>
    </div>
  );
}

function ShapeInspectorSection({
  el,
  onChange,
}: {
  el: ShapeElement;
  onChange: (patch: Partial<ShapeElement>) => void;
}) {
  return (
    <div className="space-y-3.5 border-t border-[#E5E2DC] pt-4">
      <div>
        <span className="text-[11px] text-[#6E6D6A] block mb-1.5">Relleno</span>
        <div className="grid grid-cols-6 gap-1.5 mb-2">
          {EDITORIAL_SWATCHES.map((swatch) => (
            <button
              key={swatch}
              type="button"
              onClick={() => onChange({ fill: swatch })}
              className={`h-6 border cursor-pointer ${
                el.fill.toLowerCase() === swatch.toLowerCase()
                  ? 'border-[#C84B31] ring-1 ring-[#C84B31]'
                  : 'border-[#D4D0C8]'
              }`}
              style={{ backgroundColor: swatch }}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => onChange({ fill: 'transparent' })}
          className="text-[11px] text-[#6E6D6A] hover:text-[#141413] underline cursor-pointer"
        >
          Sin relleno (transparente)
        </button>
      </div>

      <div>
        <span className="text-[11px] text-[#6E6D6A] block mb-1.5">Trazo / Borde</span>
        <div className="grid grid-cols-6 gap-1.5 mb-2">
          {EDITORIAL_SWATCHES.slice(0, 6).map((swatch) => (
            <button
              key={swatch}
              type="button"
              onClick={() => onChange({ stroke: swatch, strokeWidth: Math.max(2, el.strokeWidth) })}
              className="h-6 border border-[#D4D0C8] cursor-pointer"
              style={{ backgroundColor: swatch }}
            />
          ))}
        </div>
      </div>

      <label className="block">
        <div className="flex justify-between text-[11px] text-[#6E6D6A] mb-1">
          <span>Grosor de línea</span>
          <span className="font-mono tabular-nums text-[#141413]">{el.strokeWidth}px</span>
        </div>
        <input
          type="range"
          min={0}
          max={20}
          step={1}
          value={el.strokeWidth}
          onChange={(e) => onChange({ strokeWidth: Number(e.target.value) })}
          className="w-full accent-[#141413] cursor-pointer"
        />
      </label>

      {el.shape === 'rect' && (
        <label className="block">
          <div className="flex justify-between text-[11px] text-[#6E6D6A] mb-1">
            <span>Radio de esquina</span>
            <span className="font-mono tabular-nums text-[#141413]">{el.borderRadius}px</span>
          </div>
          <input
            type="range"
            min={0}
            max={120}
            step={2}
            value={el.borderRadius}
            onChange={(e) => onChange({ borderRadius: Number(e.target.value) })}
            className="w-full accent-[#141413] cursor-pointer"
          />
        </label>
      )}
    </div>
  );
}

function StickerInspectorSection({
  el,
  onChange,
}: {
  el: StickerElement;
  onChange: (patch: Partial<StickerElement>) => void;
}) {
  const isDoodle =
    el.variant === 'doodle-arrow' ||
    el.variant === 'doodle-star' ||
    el.variant === 'doodle-heart';
  const isTape = el.variant === 'washi-tape';

  if (isTape) {
    return (
      <div className="space-y-3.5 border-t border-[#E5E2DC] pt-4">
        <span className="text-[11px] text-[#6E6D6A] block">Tono de cinta adhesiva</span>
        <div className="grid grid-cols-4 gap-1.5">
          {[
            { label: 'Blanco', color: 'rgba(255,255,255,0.48)' },
            { label: 'Crema', color: 'rgba(232,223,205,0.58)' },
            { label: 'Kraft', color: 'rgba(196,176,148,0.52)' },
            { label: 'Terracota', color: 'rgba(200,75,49,0.28)' },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => onChange({ backgroundColor: preset.color })}
              className="py-2 text-[10px] border border-[#D4D0C8] hover:border-[#141413] text-[#141413] cursor-pointer"
              style={{ backgroundColor: preset.color }}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (isDoodle) {
    return (
      <div className="space-y-3.5 border-t border-[#E5E2DC] pt-4">
        <span className="text-[11px] text-[#6E6D6A] block mb-1.5">Color del trazo</span>
        <div className="grid grid-cols-6 gap-1.5">
          {EDITORIAL_SWATCHES.map((swatch) => (
            <button
              key={swatch}
              type="button"
              onClick={() => onChange({ color: swatch })}
              className={`h-6 border cursor-pointer ${
                el.color.toLowerCase() === swatch.toLowerCase()
                  ? 'border-[#C84B31] ring-1 ring-[#C84B31]'
                  : 'border-[#D4D0C8]'
              }`}
              style={{ backgroundColor: swatch }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3.5 border-t border-[#E5E2DC] pt-4">
      <label className="block">
        <span className="text-[11px] text-[#6E6D6A] block mb-1">Texto principal</span>
        <input
          type="text"
          value={el.label}
          onChange={(e) => onChange({ label: e.target.value })}
          className="w-full px-2.5 py-1.5 text-xs border border-[#E5E2DC] bg-[#FAF9F6] text-[#141413]"
        />
      </label>

      {(el.variant === 'stamp' || el.variant === 'index-rule') && (
        <label className="block">
          <span className="text-[11px] text-[#6E6D6A] block mb-1">Texto secundario</span>
          <input
            type="text"
            value={el.sublabel || ''}
            onChange={(e) => onChange({ sublabel: e.target.value })}
            className="w-full px-2.5 py-1.5 text-xs border border-[#E5E2DC] bg-[#FAF9F6] text-[#141413]"
          />
        </label>
      )}

      <label className="block">
        <div className="flex justify-between text-[11px] text-[#6E6D6A] mb-1">
          <span>Tamaño de fuente</span>
          <span className="font-mono tabular-nums text-[#141413]">{el.fontSize}px</span>
        </div>
        <input
          type="range"
          min={14}
          max={64}
          step={1}
          value={el.fontSize}
          onChange={(e) => onChange({ fontSize: Number(e.target.value) })}
          className="w-full accent-[#141413] cursor-pointer"
        />
      </label>

      <div>
        <span className="text-[11px] text-[#6E6D6A] block mb-1.5">Color del texto</span>
        <div className="grid grid-cols-6 gap-1.5">
          {EDITORIAL_SWATCHES.map((swatch) => (
            <button
              key={swatch}
              type="button"
              onClick={() => onChange({ color: swatch, borderColor: el.borderColor ? swatch : undefined })}
              className="h-6 border border-[#D4D0C8] cursor-pointer"
              style={{ backgroundColor: swatch }}
            />
          ))}
        </div>
      </div>

      <div>
        <span className="text-[11px] text-[#6E6D6A] block mb-1.5">Fondo de etiqueta</span>
        <div className="grid grid-cols-6 gap-1.5 mb-1.5">
          {EDITORIAL_SWATCHES.slice(0, 6).map((swatch) => (
            <button
              key={swatch}
              type="button"
              onClick={() => onChange({ backgroundColor: swatch })}
              className="h-6 border border-[#D4D0C8] cursor-pointer"
              style={{ backgroundColor: swatch }}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => onChange({ backgroundColor: 'transparent' })}
          className="text-[11px] text-[#6E6D6A] hover:text-[#141413] underline cursor-pointer"
        >
          Fondo transparente
        </button>
      </div>
    </div>
  );
}
