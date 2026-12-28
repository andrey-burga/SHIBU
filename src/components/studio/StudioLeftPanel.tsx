import { useState, useRef, useMemo } from 'react';
import {
  BookmarkCheck,
  FilePlus2,
  Image as ImageIcon,
  LayoutTemplate,
  Link2,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  Shapes,
  Type,
  Upload,
} from 'lucide-react';
import { EDITORIAL_ASSETS } from '../../data/assets';
import { SHIBUI_TEMPLATES } from '../../data/templates';
import type {
  BrandKit,
  CanvasElement,
  CarouselProject,
  FormatId,
  TemplateCategory,
  TemplateDefinition,
  ToolTab,
} from '../../types/shibui';
import {
  CAROUSEL_FORMATS,
  EDITORIAL_SWATCHES,
  TEMPLATE_CATEGORIES,
} from '../../types/shibui';
import { resolveImageFileSrc } from '../../utils/imageUpload';
import { createId } from '../../utils/id';
import { SafeImage } from '../common/SafeImage';
import { SlideMiniPreview } from '../landing/SlideMiniPreview';
import { BrandKitPanel } from './BrandKitPanel';

interface StudioLeftPanelProps {
  activeTab: ToolTab;
  onTabChange: (tab: ToolTab) => void;
  project: CarouselProject;
  activeSlideIndex: number;
  isAuthenticated?: boolean;
  isProUser?: boolean;
  brandKit: BrandKit;
  autoPagination: boolean;
  onToggleAutoPagination: () => void;
  onBrandKitChange: (kit: BrandKit) => void;
  onSaveBrandKit: () => void;
  onApplyBrandKitAll: () => void;
  onRequireProForBrand: () => void;
  onNotify?: (message: string, isError?: boolean) => void;
  onAddElement: (element: CanvasElement) => void;
  onLoadTemplate: (template: TemplateDefinition) => void;
  onStartBlank: (format: FormatId) => void;
  onChangeFormat: (format: FormatId) => void;
  onUpdateSlideBg: (color: string, texture?: boolean) => void;
  onApplyBgAll: (color: string, texture?: boolean) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const TABS: { id: ToolTab; label: string; icon: typeof LayoutTemplate; isPro?: boolean }[] = [
  { id: 'templates', label: 'Plantillas', icon: LayoutTemplate },
  { id: 'text', label: 'Texto', icon: Type },
  { id: 'photos', label: 'Fotos', icon: ImageIcon },
  { id: 'elements', label: 'Elementos', icon: Shapes },
  { id: 'background', label: 'Fondo', icon: Palette },
  { id: 'brand', label: 'Marca', icon: BookmarkCheck, isPro: true },
];

export function StudioLeftPanel({
  activeTab,
  onTabChange,
  project,
  activeSlideIndex,
  isAuthenticated = false,
  isProUser = false,
  brandKit,
  autoPagination,
  onToggleAutoPagination,
  onBrandKitChange,
  onSaveBrandKit,
  onApplyBrandKitAll,
  onRequireProForBrand,
  onNotify,
  onAddElement,
  onLoadTemplate,
  onStartBlank,
  onChangeFormat,
  onUpdateSlideBg,
  onApplyBgAll,
  collapsed,
  onToggleCollapse,
}: StudioLeftPanelProps) {
  const [urlInput, setUrlInput] = useState('');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [templateFilter, setTemplateFilter] = useState<'Todas' | TemplateCategory>('Todas');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeSlide = project.slides[activeSlideIndex];
  const format = CAROUSEL_FORMATS[project.format];
  const slideId = activeSlide?.id || '';
  const nextZ = useMemo(() => {
    if (!activeSlide || activeSlide.elements.length === 0) return 1;
    return Math.max(...activeSlide.elements.map((e) => e.zIndex)) + 1;
  }, [activeSlide]);

  const templatePreviews = useMemo(() => {
    const map: Record<string, CarouselProject> = {};
    for (const tpl of SHIBUI_TEMPLATES) {
      map[tpl.id] = tpl.createProject();
    }
    return map;
  }, []);

  const isDarkBg =
    activeSlide?.backgroundColor === '#141413' ||
    activeSlide?.backgroundColor === '#232220' ||
    activeSlide?.backgroundColor === '#35403B';
  const defaultInk = isDarkBg ? '#FAF9F6' : '#141413';
  const defaultMuted = isDarkBg ? '#C7C3BA' : '#6E6D6A';

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    if (!file.type.startsWith('image/')) {
      setUploadError('Selecciona un archivo de imagen válido (JPG, PNG, WebP).');
      return;
    }
    setUploadingPhoto(true);
    try {
      const src = await resolveImageFileSrc(file, isAuthenticated, onNotify);

      onAddElement({
        id: createId('el'),
        slideId,
        type: 'image',
        src,
        alt: file.name.replace(/\.[^.]+$/, ''),
        objectFit: 'cover',
        borderRadius: 0,
        x: 120,
        y: Math.round((format.height - 640) / 2),
        width: 840,
        height: 640,
        rotation: 0,
        opacity: 1,
        zIndex: nextZ,
      });
    } catch {
      setUploadError('Error al procesar la imagen.');
    } finally {
      setUploadingPhoto(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAddUrlImage = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = urlInput.trim();
    if (!cleaned) return;
    setUploadError(null);
    if (!/^https?:\/\//i.test(cleaned) && !cleaned.startsWith('/')) {
      setUploadError('Introduce una URL válida que empiece con https://');
      return;
    }
    onAddElement({
      id: createId('el'),
      slideId,
      type: 'image',
      src: cleaned,
      alt: 'Fotografía externa',
      objectFit: 'cover',
      borderRadius: 0,
      x: 120,
      y: Math.round((format.height - 640) / 2),
      width: 840,
      height: 640,
      rotation: 0,
      opacity: 1,
      zIndex: nextZ,
    });
    setUrlInput('');
  };

  return (
    <aside className="flex shrink-0 min-h-0 overflow-hidden border-r border-[#E5E2DC] bg-[#FFFFFF] z-20">
      {/* Vertical icon rail */}
      <nav
        aria-label="Herramientas del estudio"
        className="w-[68px] border-r border-[#E5E2DC] bg-[#FAF9F6] flex flex-col items-center justify-between py-3 shrink-0"
      >
        <div className="flex flex-col items-center gap-1">
          {TABS.map(({ id, label, icon: Icon, isPro }) => {
            const active = activeTab === id && !collapsed;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  onTabChange(id);
                  if (collapsed) onToggleCollapse();
                }}
                className={`relative w-[56px] py-2.5 flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#FFFFFF] text-[#141413] border border-[#E5E2DC]'
                    : 'text-[#6E6D6A] hover:text-[#141413] hover:bg-[#F1EEE8] border border-transparent'
                }`}
              >
                {isPro && (
                  <span className="absolute top-0.5 right-0.5 text-[7px] font-mono font-medium leading-none tracking-[0.06em] px-1 py-0.5 bg-[#141413] text-[#FAF9F6]">
                    PRO
                  </span>
                )}
                <Icon className="w-[18px] h-[18px]" strokeWidth={active ? 1.85 : 1.5} />
                <span className="text-[10px] font-medium leading-none">{label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onToggleCollapse}
          title={collapsed ? 'Expandir panel lateral' : 'Colapsar panel lateral'}
          aria-label={collapsed ? 'Expandir panel lateral' : 'Colapsar panel lateral'}
          className="w-[44px] h-9 flex items-center justify-center text-[#6E6D6A] hover:text-[#141413] hover:bg-[#F1EEE8] transition-colors cursor-pointer"
        >
          {collapsed ? (
            <PanelLeftOpen className="w-4 h-4" strokeWidth={1.6} />
          ) : (
            <PanelLeftClose className="w-4 h-4" strokeWidth={1.6} />
          )}
        </button>
      </nav>

      {/* Drawer content */}
      {!collapsed && (
      <div
        key={activeTab}
        className="shibui-panel-enter w-[264px] xl:w-[280px] min-h-0 overflow-y-auto shibui-scroll p-4 flex flex-col gap-5"
      >
        {activeTab === 'templates' && (
          <>
            <div>
              <h2 className="text-xs font-semibold text-[#141413] mb-3">Formato del lienzo</h2>
              <div className="grid grid-cols-2 gap-1.5">
                {(['4:5', '9:16'] as FormatId[]).map((fid) => {
                  const f = CAROUSEL_FORMATS[fid];
                  const active = project.format === fid;
                  return (
                    <button
                      key={fid}
                      type="button"
                      onClick={() => onChangeFormat(fid)}
                      className={`px-2.5 py-2.5 text-left border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#141413] text-[#FAF9F6] border-[#141413]'
                          : 'bg-[#FAF9F6] text-[#141413] border-[#E5E2DC] hover:border-[#141413]'
                      }`}
                    >
                      <div className="text-xs font-medium tabular-nums">{fid}</div>
                      <div
                        className={`text-[10px] tabular-nums mt-0.5 ${
                          active ? 'text-[#C7C3BA]' : 'text-[#6E6D6A]'
                        }`}
                      >
                        {f.width}×{f.height}
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onStartBlank(project.format)}
                className="w-full mt-2.5 inline-flex items-center justify-center gap-2 py-2 px-3 border border-dashed border-[#C7C2B8] bg-[#FAF9F6] hover:border-[#141413] hover:bg-[#FFFFFF] text-xs font-medium text-[#141413] transition-colors cursor-pointer"
              >
                <FilePlus2 className="w-3.5 h-3.5 shrink-0" strokeWidth={1.65} />
                <span>En blanco ({project.format})</span>
              </button>
            </div>

            <div className="border-t border-[#E5E2DC] pt-4">
              <h2 className="text-xs font-semibold text-[#141413] mb-2.5">
                Plantillas editoriales
              </h2>

              <div className="flex flex-wrap gap-1 mb-3.5">
                {TEMPLATE_CATEGORIES.map((category) => {
                  const active = templateFilter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setTemplateFilter(category)}
                      className={`px-2 py-1 text-[10px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#141413] text-[#FAF9F6] border-[#141413]'
                          : 'bg-[#FAF9F6] text-[#6E6D6A] border-[#E5E2DC] hover:text-[#141413] hover:border-[#141413]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div key={templateFilter} className="space-y-3">
                {SHIBUI_TEMPLATES.filter(
                  (tpl) => templateFilter === 'Todas' || tpl.category === templateFilter
                ).map((tpl, idx) => {
                  const preview = templatePreviews[tpl.id];
                  const isCurrent = project.templateId === tpl.id;
                  const isLocked = Boolean(tpl.isPro && !isProUser);
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => onLoadTemplate(tpl)}
                      style={{ '--stagger-i': Math.min(idx, 5) } as React.CSSProperties}
                      className={`shibui-stagger relative w-full text-left border transition-colors overflow-hidden cursor-pointer ${
                        isCurrent
                          ? 'border-[#141413] bg-[#FAF9F6]'
                          : 'border-[#E5E2DC] bg-[#FFFFFF] hover:border-[#141413]'
                      }`}
                    >
                      {tpl.isPro && (
                        <span className="absolute top-2 right-2 z-10 px-1.5 py-0.5 text-[9px] font-mono font-medium tracking-[0.1em] bg-[#141413] text-[#FAF9F6]">
                          PRO
                        </span>
                      )}

                      <div className="bg-[#ECE8E0]/60 py-3 px-3 flex items-center justify-center gap-1.5 border-b border-[#E5E2DC]">
                        <SlideMiniPreview
                          project={preview}
                          slideIndex={0}
                          width={tpl.format === '9:16' ? 66 : 92}
                        />
                        <SlideMiniPreview
                          project={preview}
                          slideIndex={1}
                          width={tpl.format === '9:16' ? 66 : 92}
                        />
                      </div>
                      <div className="p-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-editorial text-sm font-medium text-[#141413]">
                            {tpl.name}
                          </span>
                          <span className="text-[10px] text-[#6E6D6A] tabular-nums shrink-0">
                            {tpl.format} · {tpl.slideCount}p
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-[#6E6D6A] mt-1 leading-snug">
                          <span>{tpl.category}</span>
                          {isLocked && (
                            <span className="text-[10px] font-medium text-[#C84B31]">
                              Plan Pro
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {activeTab === 'text' && (
          <div className="space-y-2.5">
            <h2 className="text-xs font-semibold text-[#141413] mb-1">Tipografía editorial</h2>
            <p className="text-[11px] text-[#6E6D6A] mb-3 leading-snug">
              Añade un bloque y haz doble clic en el lienzo para editarlo en línea.
            </p>

            <button
              type="button"
              onClick={() =>
                onAddElement({
                  id: createId('el'),
                  slideId,
                  type: 'text',
                  content: 'Titular con\npresencia.',
                  fontFamily: 'Playfair Display',
                  fontSize: 96,
                  fontWeight: 500,
                  fontStyle: 'normal',
                  color: defaultInk,
                  textAlign: 'left',
                  lineHeight: 1.02,
                  letterSpacing: -2,
                  x: 84,
                  y: 260,
                  width: 860,
                  height: 220,
                  rotation: 0,
                  opacity: 1,
                  zIndex: nextZ,
                })
              }
              className="w-full text-left p-4 border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] transition-colors cursor-pointer"
            >
              <div className="font-editorial text-2xl font-medium text-[#141413] leading-none">
                Titular editorial
              </div>
              <div className="text-[11px] text-[#6E6D6A] mt-1.5">Playfair Display · 96 px</div>
            </button>

            <button
              type="button"
              onClick={() =>
                onAddElement({
                  id: createId('el'),
                  slideId,
                  type: 'text',
                  content: 'Subtítulo en cursiva poética',
                  fontFamily: 'Instrument Serif',
                  fontSize: 64,
                  fontWeight: 400,
                  fontStyle: 'italic',
                  color: defaultInk,
                  textAlign: 'left',
                  lineHeight: 1.08,
                  letterSpacing: -0.5,
                  x: 84,
                  y: 360,
                  width: 840,
                  height: 150,
                  rotation: 0,
                  opacity: 1,
                  zIndex: nextZ,
                })
              }
              className="w-full text-left p-4 border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] transition-colors cursor-pointer"
            >
              <div
                className="text-xl italic text-[#141413] leading-tight"
                style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
              >
                Subtítulo expresivo
              </div>
              <div className="text-[11px] text-[#6E6D6A] mt-1.5">Instrument Serif · 64 px</div>
            </button>

            <button
              type="button"
              onClick={() =>
                onAddElement({
                  id: createId('el'),
                  slideId,
                  type: 'text',
                  content: 'Escribe aquí una idea clara y directa que acompañe la composición visual sin saturar la diapositiva.',
                  fontFamily: 'Plus Jakarta Sans',
                  fontSize: 32,
                  fontWeight: 400,
                  fontStyle: 'normal',
                  color: defaultMuted,
                  textAlign: 'left',
                  lineHeight: 1.52,
                  letterSpacing: -0.2,
                  x: 84,
                  y: 520,
                  width: 820,
                  height: 180,
                  rotation: 0,
                  opacity: 1,
                  zIndex: nextZ,
                })
              }
              className="w-full text-left p-4 border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] transition-colors cursor-pointer"
            >
              <div className="text-sm text-[#141413] font-normal">Cuerpo de lectura</div>
              <div className="text-[11px] text-[#6E6D6A] mt-1">Plus Jakarta Sans · 32 px</div>
            </button>

            <button
              type="button"
              onClick={() =>
                onAddElement({
                  id: createId('el'),
                  slideId,
                  type: 'text',
                  content: '«La simplicidad es la máxima sofisticación editorial.»',
                  fontFamily: 'Cormorant Garamond',
                  fontSize: 56,
                  fontWeight: 500,
                  fontStyle: 'italic',
                  color: defaultInk,
                  textAlign: 'center',
                  lineHeight: 1.15,
                  letterSpacing: -0.4,
                  x: 110,
                  y: 480,
                  width: 860,
                  height: 200,
                  rotation: 0,
                  opacity: 1,
                  zIndex: nextZ,
                })
              }
              className="w-full text-left p-4 border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] transition-colors cursor-pointer"
            >
              <div
                className="text-lg italic text-[#141413] leading-snug"
                style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              >
                «Cita editorial»
              </div>
              <div className="text-[11px] text-[#6E6D6A] mt-1">Cormorant Garamond · 56 px</div>
            </button>

            <button
              type="button"
              onClick={() =>
                onAddElement({
                  id: createId('el'),
                  slideId,
                  type: 'text',
                  content: 'Capítulo 01 · Nota de archivo',
                  fontFamily: 'IBM Plex Mono',
                  fontSize: 22,
                  fontWeight: 400,
                  fontStyle: 'normal',
                  color: defaultMuted,
                  textAlign: 'left',
                  lineHeight: 1.4,
                  letterSpacing: 1.2,
                  textTransform: 'uppercase',
                  x: 84,
                  y: 120,
                  width: 640,
                  height: 44,
                  rotation: 0,
                  opacity: 1,
                  zIndex: nextZ,
                })
              }
              className="w-full text-left p-3.5 border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] transition-colors cursor-pointer"
            >
              <div className="font-mono text-[11px] tracking-[0.08em] text-[#141413]">
                NOTA / PIE DE PÁGINA
              </div>
              <div className="text-[11px] text-[#6E6D6A] mt-1">IBM Plex Mono · 22 px</div>
            </button>
            <button
              type="button"
              onClick={() =>
                onAddElement({
                  id: createId('el'),
                  slideId,
                  type: 'text',
                  content: 'Nota al margen,\ndomingo tranquilo.',
                  fontFamily: 'Caveat',
                  fontSize: 58,
                  fontWeight: 500,
                  fontStyle: 'normal',
                  color: '#C84B31',
                  textAlign: 'left',
                  lineHeight: 1.05,
                  letterSpacing: 0,
                  x: 120,
                  y: 620,
                  width: 520,
                  height: 150,
                  rotation: -3,
                  opacity: 1,
                  zIndex: nextZ,
                })
              }
              className="w-full text-left p-3.5 border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] transition-colors cursor-pointer"
            >
              <div
                className="text-2xl text-[#141413] leading-none"
                style={{ fontFamily: '"Caveat", cursive' }}
              >
                Nota manuscrita
              </div>
              <div className="text-[11px] text-[#6E6D6A] mt-1">Caveat · 58 px</div>
            </button>
          </div>
        )}

        {activeTab === 'photos' && (
          <div className="space-y-5">
            <div>
              <h2 className="text-xs font-semibold text-[#141413] mb-3">Subir imagen propia</h2>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploadingPhoto}
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 border border-dashed border-[#C7C2B8] bg-[#FAF9F6] hover:border-[#141413] disabled:opacity-60 text-xs font-medium text-[#141413] transition-colors cursor-pointer"
              >
                <Upload className="w-4 h-4" strokeWidth={1.6} />
                <span>
                  {uploadingPhoto
                    ? 'Subiendo imagen...'
                    : isAuthenticated
                    ? 'Subir a la nube'
                    : 'Desde el dispositivo'}
                </span>
              </button>

              <form onSubmit={handleAddUrlImage} className="mt-3 space-y-2">
                <div className="relative">
                  <Link2
                    className="w-3.5 h-3.5 text-[#6E6D6A] absolute left-3 top-1/2 -translate-y-1/2"
                    strokeWidth={1.6}
                  />
                  <input
                    type="text"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="Pegar URL de imagen..."
                    className="w-full pl-8 pr-3 py-2 text-xs border border-[#E5E2DC] bg-[#FFFFFF] text-[#141413] placeholder:text-[#9A9790] focus:outline-none focus:border-[#141413]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 text-xs font-medium bg-[#141413] text-[#FAF9F6] hover:bg-[#2A2927] transition-colors cursor-pointer"
                >
                  Insertar desde URL
                </button>
              </form>

              {uploadError && (
                <p className="text-[11px] text-[#C84B31] mt-2 leading-snug">{uploadError}</p>
              )}
            </div>

            <div className="border-t border-[#E5E2DC] pt-4">
              <h2 className="text-xs font-semibold text-[#141413] mb-3">Archivo fotográfico</h2>
              <div className="grid grid-cols-2 gap-2">
                {EDITORIAL_ASSETS.map((asset) => (
                  <div key={asset.id} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() =>
                        onAddElement({
                          id: createId('el'),
                          slideId,
                          type: 'image',
                          src: asset.src,
                          alt: asset.title,
                          objectFit: 'cover',
                          borderRadius: 0,
                          x: asset.isPanoramic ? 84 : 140,
                          y: asset.isPanoramic ? 380 : 260,
                          width: asset.isPanoramic ? 1960 : 800,
                          height: asset.isPanoramic ? 680 : 620,
                          rotation: 0,
                          opacity: 1,
                          zIndex: nextZ,
                        })
                      }
                      className="group relative aspect-[3/4] overflow-hidden border border-[#E5E2DC] hover:border-[#141413] transition-colors cursor-pointer bg-[#ECE8E0]"
                      title={`Añadir ${asset.title}${asset.isPanoramic ? ' (panorámica 2 diapositivas)' : ''}`}
                    >
                      <SafeImage
                        src={asset.src}
                        alt={asset.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {asset.isPanoramic && (
                        <span className="absolute bottom-1.5 left-1.5 bg-[#141413]/85 text-[#FAF9F6] text-[9px] px-1.5 py-0.5 tracking-wide">
                          Panorámica
                        </span>
                      )}
                    </button>
                    <span className="text-[11px] text-[#6E6D6A] mt-1 truncate">{asset.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'elements' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xs font-semibold text-[#141413] mb-3">Formas geométricas</h2>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onAddElement({
                      id: createId('el'),
                      slideId,
                      type: 'shape',
                      shape: 'rect',
                      fill: isDarkBg ? '#FAF9F6' : '#141413',
                      stroke: 'transparent',
                      strokeWidth: 0,
                      borderRadius: 0,
                      x: 340,
                      y: 520,
                      width: 400,
                      height: 240,
                      rotation: 0,
                      opacity: 1,
                      zIndex: nextZ,
                    })
                  }
                  className="p-3 border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] flex flex-col items-center gap-2 transition-colors cursor-pointer"
                >
                  <div className="w-12 h-8 bg-[#141413]" />
                  <span className="text-[11px] text-[#141413]">Rectángulo</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onAddElement({
                      id: createId('el'),
                      slideId,
                      type: 'shape',
                      shape: 'frame',
                      fill: 'transparent',
                      stroke: defaultInk,
                      strokeWidth: 2,
                      borderRadius: 0,
                      x: 100,
                      y: 120,
                      width: 880,
                      height: format.height - 240,
                      rotation: 0,
                      opacity: 1,
                      zIndex: nextZ,
                    })
                  }
                  className="p-3 border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] flex flex-col items-center gap-2 transition-colors cursor-pointer"
                >
                  <div className="w-12 h-8 border-2 border-[#141413]" />
                  <span className="text-[11px] text-[#141413]">Marco</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onAddElement({
                      id: createId('el'),
                      slideId,
                      type: 'shape',
                      shape: 'circle',
                      fill: '#C84B31',
                      stroke: 'transparent',
                      strokeWidth: 0,
                      borderRadius: 999,
                      x: 420,
                      y: 520,
                      width: 240,
                      height: 240,
                      rotation: 0,
                      opacity: 1,
                      zIndex: nextZ,
                    })
                  }
                  className="p-3 border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] flex flex-col items-center gap-2 transition-colors cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full bg-[#C84B31]" />
                  <span className="text-[11px] text-[#141413]">Círculo</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onAddElement({
                      id: createId('el'),
                      slideId,
                      type: 'shape',
                      shape: 'line-h',
                      fill: defaultInk,
                      stroke: defaultInk,
                      strokeWidth: 2,
                      borderRadius: 0,
                      x: 84,
                      y: Math.round(format.height / 2),
                      width: 912,
                      height: 2,
                      rotation: 0,
                      opacity: 1,
                      zIndex: nextZ,
                    })
                  }
                  className="p-3 border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] flex flex-col items-center gap-2 transition-colors cursor-pointer"
                >
                  <div className="w-12 h-8 flex items-center">
                    <div className="w-full h-[2px] bg-[#141413]" />
                  </div>
                  <span className="text-[11px] text-[#141413]">Línea H</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onAddElement({
                      id: createId('el'),
                      slideId,
                      type: 'shape',
                      shape: 'line-v',
                      fill: defaultInk,
                      stroke: defaultInk,
                      strokeWidth: 2,
                      borderRadius: 0,
                      x: 540,
                      y: 260,
                      width: 2,
                      height: 600,
                      rotation: 0,
                      opacity: 1,
                      zIndex: nextZ,
                    })
                  }
                  className="p-3 border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] flex flex-col items-center gap-2 transition-colors cursor-pointer"
                >
                  <div className="w-12 h-8 flex justify-center">
                    <div className="h-full w-[2px] bg-[#141413]" />
                  </div>
                  <span className="text-[11px] text-[#141413]">Línea V</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onAddElement({
                      id: createId('el'),
                      slideId,
                      type: 'shape',
                      shape: 'rect',
                      fill: '#C84B31',
                      stroke: 'transparent',
                      strokeWidth: 0,
                      borderRadius: 0,
                      x: 84,
                      y: 420,
                      width: 96,
                      height: 8,
                      rotation: 0,
                      opacity: 1,
                      zIndex: nextZ,
                    })
                  }
                  className="p-3 border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] flex flex-col items-center gap-2 transition-colors cursor-pointer"
                >
                  <div className="w-12 h-8 flex items-center justify-center">
                    <div className="w-8 h-1.5 bg-[#C84B31]" />
                  </div>
                  <span className="text-[11px] text-[#141413]">Acento</span>
                </button>
              </div>
            </div>

            <div className="border-t border-[#E5E2DC] pt-4">
              <h2 className="text-xs font-semibold text-[#141413] mb-3">
                Stickers y etiquetas editoriales
              </h2>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() =>
                    onAddElement({
                      id: createId('el'),
                      slideId,
                      type: 'sticker',
                      variant: 'page-num',
                      label: `${String(activeSlideIndex + 1).padStart(2, '0')} / ${String(
                        project.slides.length
                      ).padStart(2, '0')}`,
                      color: defaultMuted,
                      backgroundColor: 'transparent',
                      fontSize: 24,
                      fontFamily: 'IBM Plex Mono',
                      x: 84,
                      y: format.height - 108,
                      width: 180,
                      height: 44,
                      rotation: 0,
                      opacity: 1,
                      zIndex: nextZ,
                    })
                  }
                  className="w-full px-3.5 py-2.5 border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span className="font-mono text-xs tabular-nums text-[#141413]">01 / 05</span>
                  <span className="text-[11px] text-[#6E6D6A]">Paginación</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onAddElement({
                      id: createId('el'),
                      slideId,
                      type: 'sticker',
                      variant: 'swipe-arrow',
                      label: 'Deslizar',
                      color: defaultInk,
                      backgroundColor: 'transparent',
                      fontSize: 24,
                      fontFamily: 'Plus Jakarta Sans',
                      x: 780,
                      y: format.height - 112,
                      width: 216,
                      height: 48,
                      rotation: 0,
                      opacity: 1,
                      zIndex: nextZ,
                    })
                  }
                  className="w-full px-3.5 py-2.5 border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span className="text-xs font-medium text-[#141413]">Deslizar →</span>
                  <span className="text-[11px] text-[#6E6D6A]">Flecha</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onAddElement({
                      id: createId('el'),
                      slideId,
                      type: 'sticker',
                      variant: 'badge',
                      label: 'Guardar serie',
                      color: '#FAF9F6',
                      backgroundColor: '#141413',
                      fontSize: 24,
                      fontFamily: 'Plus Jakarta Sans',
                      x: 84,
                      y: 920,
                      width: 280,
                      height: 66,
                      rotation: 0,
                      opacity: 1,
                      zIndex: nextZ,
                    })
                  }
                  className="w-full px-3.5 py-2.5 border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span className="text-[11px] font-medium bg-[#141413] text-[#FAF9F6] px-2.5 py-1">
                    Guardar serie
                  </span>
                  <span className="text-[11px] text-[#6E6D6A]">Badge</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onAddElement({
                      id: createId('el'),
                      slideId,
                      type: 'sticker',
                      variant: 'stamp',
                      label: 'SHIBUI',
                      sublabel: '2026',
                      color: defaultInk,
                      backgroundColor: 'transparent',
                      borderColor: defaultInk,
                      fontSize: 20,
                      fontFamily: 'IBM Plex Mono',
                      x: 84,
                      y: 96,
                      width: 200,
                      height: 58,
                      rotation: 0,
                      opacity: 1,
                      zIndex: nextZ,
                    })
                  }
                  className="w-full px-3.5 py-2.5 border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span className="font-mono text-[10px] tracking-[0.14em] border border-[#141413] px-2 py-0.5 text-[#141413]">
                    SHIBUI · 2026
                  </span>
                  <span className="text-[11px] text-[#6E6D6A]">Sello</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onAddElement({
                      id: createId('el'),
                      slideId,
                      type: 'sticker',
                      variant: 'index-rule',
                      label: 'Nota editorial',
                      sublabel: 'VOL. 01',
                      color: defaultMuted,
                      backgroundColor: 'transparent',
                      fontSize: 22,
                      fontFamily: 'Plus Jakarta Sans',
                      x: 84,
                      y: 78,
                      width: 912,
                      height: 44,
                      rotation: 0,
                      opacity: 1,
                      zIndex: nextZ,
                    })
                  }
                  className="w-full px-3.5 py-2.5 border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span className="text-xs text-[#141413]">Cabecera doble</span>
                  <span className="text-[11px] text-[#6E6D6A]">Encabezado</span>
                </button>
              </div>
            </div>

            <div className="border-t border-[#E5E2DC] pt-4">
              <h2 className="text-xs font-semibold text-[#141413] mb-3">
                Collage y detalles orgánicos
              </h2>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onAddElement({
                      id: createId('el'),
                      slideId,
                      type: 'sticker',
                      variant: 'washi-tape',
                      label: 'Cinta washi',
                      color: '#141413',
                      backgroundColor: 'rgba(255,255,255,0.48)',
                      fontSize: 18,
                      fontFamily: 'Plus Jakarta Sans',
                      x: 420,
                      y: 220,
                      width: 240,
                      height: 58,
                      rotation: -4,
                      opacity: 0.92,
                      zIndex: nextZ,
                    })
                  }
                  className="p-3 border border-[#E5E2DC] bg-[#EFECE6] hover:border-[#141413] flex flex-col items-center gap-2 transition-colors cursor-pointer"
                >
                  <div
                    className="w-14 h-4 -rotate-3"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.65)',
                      boxShadow: '0 2px 6px rgba(20,20,19,0.1)',
                    }}
                  />
                  <span className="text-[11px] text-[#141413]">Washi tape</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onAddElement({
                      id: createId('el'),
                      slideId,
                      type: 'sticker',
                      variant: 'doodle-arrow',
                      label: 'Flecha curva',
                      color: defaultInk,
                      backgroundColor: 'transparent',
                      fontSize: 20,
                      fontFamily: 'Caveat',
                      x: 440,
                      y: 420,
                      width: 140,
                      height: 84,
                      rotation: 0,
                      opacity: 0.85,
                      zIndex: nextZ,
                    })
                  }
                  className="p-3 border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] flex flex-col items-center gap-2 transition-colors cursor-pointer"
                >
                  <svg viewBox="0 0 120 72" className="w-10 h-6" fill="none">
                    <path d="M6 56C22 18 68 8 110 26" stroke="#141413" strokeWidth="5" strokeLinecap="round" />
                    <path d="M95 14L112 27L93 36" stroke="#141413" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-[11px] text-[#141413]">Flecha curva</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onAddElement({
                      id: createId('el'),
                      slideId,
                      type: 'sticker',
                      variant: 'doodle-star',
                      label: 'Estrella',
                      color: '#C84B31',
                      backgroundColor: 'transparent',
                      fontSize: 20,
                      fontFamily: 'Caveat',
                      x: 490,
                      y: 320,
                      width: 72,
                      height: 72,
                      rotation: 8,
                      opacity: 0.9,
                      zIndex: nextZ,
                    })
                  }
                  className="p-3 border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] flex flex-col items-center gap-2 transition-colors cursor-pointer"
                >
                  <svg viewBox="0 0 64 64" className="w-6 h-6" fill="none">
                    <path d="M32 6C34 22 42 30 58 32C42 34 34 42 32 58C30 42 22 34 6 32C22 30 30 22 32 6Z" stroke="#141413" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-[11px] text-[#141413]">Estrellita</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onAddElement({
                      id: createId('el'),
                      slideId,
                      type: 'sticker',
                      variant: 'doodle-heart',
                      label: 'Corazón',
                      color: defaultInk,
                      backgroundColor: 'transparent',
                      fontSize: 20,
                      fontFamily: 'Caveat',
                      x: 490,
                      y: 520,
                      width: 72,
                      height: 68,
                      rotation: -6,
                      opacity: 0.85,
                      zIndex: nextZ,
                    })
                  }
                  className="p-3 border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#141413] flex flex-col items-center gap-2 transition-colors cursor-pointer"
                >
                  <svg viewBox="0 0 64 60" className="w-6 h-6" fill="none">
                    <path d="M32 52C28 48 8 34 8 20C8 12 14 7 21 7C26 7 30 10 32 15C34 10 38 7 43 7C50 7 56 12 56 20C56 34 36 48 32 52Z" stroke="#141413" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-[11px] text-[#141413]">Corazón</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'background' && activeSlide && (
          <div className="space-y-5">
            <div>
              <h2 className="text-xs font-semibold text-[#141413] mb-3">
                Color de diapositiva {String(activeSlideIndex + 1).padStart(2, '0')}
              </h2>
              <div className="grid grid-cols-4 gap-2 mb-4">
                {EDITORIAL_SWATCHES.map((swatch) => {
                  const active =
                    activeSlide.backgroundColor.toLowerCase() === swatch.toLowerCase();
                  return (
                    <button
                      key={swatch}
                      type="button"
                      onClick={() => onUpdateSlideBg(swatch, activeSlide.paperTexture)}
                      title={swatch}
                      className={`h-10 border transition-transform cursor-pointer ${
                        active
                          ? 'border-[#C84B31] ring-1 ring-[#C84B31] scale-[1.03]'
                          : 'border-[#D4D0C8] hover:border-[#141413]'
                      }`}
                      style={{ backgroundColor: swatch }}
                    />
                  );
                })}
              </div>

              <label className="block">
                <span className="text-[11px] text-[#6E6D6A] block mb-1.5">
                  Color personalizado (HEX)
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={activeSlide.backgroundColor}
                    onChange={(e) =>
                      onUpdateSlideBg(e.target.value, activeSlide.paperTexture)
                    }
                    className="w-10 h-9 border border-[#E5E2DC] bg-transparent cursor-pointer"
                  />
                  <input
                    type="text"
                    value={activeSlide.backgroundColor.toUpperCase()}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (/^#[0-9A-Fa-f]{0,6}$/.test(val)) {
                        onUpdateSlideBg(val, activeSlide.paperTexture);
                      }
                    }}
                    className="flex-1 font-mono text-xs px-2.5 py-2 border border-[#E5E2DC] bg-[#FAF9F6] text-[#141413] focus:outline-none focus:border-[#141413]"
                  />
                </div>
              </label>
            </div>

            <div className="border-t border-[#E5E2DC] pt-4">
              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <div>
                  <div className="text-xs font-medium text-[#141413]">Textura de papel</div>
                  <div className="text-[11px] text-[#6E6D6A] mt-0.5">
                    Grano sutil de revista impresa
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={Boolean(activeSlide.paperTexture)}
                  onChange={(e) =>
                    onUpdateSlideBg(activeSlide.backgroundColor, e.target.checked)
                  }
                  className="w-4 h-4 accent-[#141413] cursor-pointer"
                />
              </label>
            </div>

            <div className="border-t border-[#E5E2DC] pt-4">
              <button
                type="button"
                onClick={() =>
                  onApplyBgAll(activeSlide.backgroundColor, activeSlide.paperTexture)
                }
                className="w-full py-2.5 border border-[#141413] text-xs font-medium text-[#141413] hover:bg-[#141413] hover:text-[#FAF9F6] transition-colors cursor-pointer"
              >
                Aplicar fondo a todas las diapositivas
              </button>
            </div>
          </div>
        )}

        {activeTab === 'brand' && (
          <BrandKitPanel
            brandKit={brandKit}
            isProUser={isProUser}
            autoPagination={autoPagination}
            onToggleAutoPagination={onToggleAutoPagination}
            onChange={onBrandKitChange}
            onSave={onSaveBrandKit}
            onApplyAll={onApplyBrandKitAll}
            onRequirePro={onRequireProForBrand}
          />
        )}
      </div>
      )}
    </aside>
  );
}
