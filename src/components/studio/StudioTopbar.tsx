import { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  Cloud,
  Download,
  Eye,
  FolderOpen,
  Loader2,
  Redo2,
  Undo2,
  User,
} from 'lucide-react';
import type { AuthUser } from '../../utils/api';
import type { ExportFormat, FormatId } from '../../types/shibui';
import { CAROUSEL_FORMATS } from '../../types/shibui';
import { formatSavedTime } from '../../utils/storage';

interface StudioTopbarProps {
  title: string;
  onTitleChange: (title: string) => void;
  onBackHome: () => void;
  lastSavedAt: string | null;
  user: AuthUser | null;
  isProUser: boolean;
  format: FormatId;
  slideCount: number;
  isCloudSynced: boolean;
  cloudDirty: boolean;
  savingCloud: boolean;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onOpenPreview: () => void;
  onOpenProModal: (context?: 'cloud-save' | 'export') => void;
  onOpenProjectsModal: () => void;
  onSaveCloud: () => void;
  onExportZip: (exportFormat: ExportFormat) => void;
  exportState: { exporting: boolean; current: number; total: number };
}

export function StudioTopbar({
  title,
  onTitleChange,
  onBackHome,
  lastSavedAt,
  user,
  isProUser,
  format,
  slideCount,
  isCloudSynced,
  cloudDirty,
  savingCloud,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onOpenPreview,
  onOpenProModal,
  onOpenProjectsModal,
  onSaveCloud,
  onExportZip,
  exportState,
}: StudioTopbarProps) {
  const [editingTitle, setEditingTitle] = useState(false);
  const [draft, setDraft] = useState(title);
  const [exportOpen, setExportOpen] = useState(false);
  const [selectedExportFormat, setSelectedExportFormat] = useState<ExportFormat>('png');
  const inputRef = useRef<HTMLInputElement>(null);
  const exportPopoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDraft(title);
  }, [title]);

  useEffect(() => {
    if (editingTitle) {
      inputRef.current?.select();
    }
  }, [editingTitle]);

  useEffect(() => {
    if (!exportOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        exportPopoverRef.current &&
        !exportPopoverRef.current.contains(e.target as Node)
      ) {
        setExportOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [exportOpen]);

  const commitTitle = () => {
    const cleaned = draft.trim() || 'Carrusel sin título';
    onTitleChange(cleaned);
    setDraft(cleaned);
    setEditingTitle(false);
  };

  const formatMeta = CAROUSEL_FORMATS[format];
  const proW = formatMeta.width * 2;
  const proH = formatMeta.height * 2;

  return (
    <header className="h-14 bg-[#FFFFFF] border-b border-[#E5E2DC] px-3 sm:px-4 flex items-center justify-between gap-3 shrink-0 z-30">
      {/* Left: back + editable project title + quiet save indicator */}
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={onBackHome}
          title="Volver al inicio"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#6E6D6A] hover:text-[#141413] hover:bg-[#F6F4F0] transition-colors shrink-0 cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span className="hidden sm:inline font-editorial text-sm font-semibold tracking-[0.12em] text-[#141413]">
            SHIBUI
          </span>
        </button>

        <span className="h-4 w-px bg-[#E5E2DC] shrink-0" aria-hidden="true" />

        <div className="min-w-0 flex items-center gap-3">
          {editingTitle ? (
            <input
              ref={inputRef}
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={commitTitle}
              onKeyDown={(e) => {
                if (e.key === 'Enter') commitTitle();
                if (e.key === 'Escape') {
                  setDraft(title);
                  setEditingTitle(false);
                }
              }}
              className="text-sm font-medium text-[#141413] bg-[#F6F4F0] border border-[#141413] px-2 py-1 focus:outline-none w-44 sm:w-56"
            />
          ) : (
            <button
              type="button"
              onClick={() => setEditingTitle(true)}
              title="Haz clic para renombrar el proyecto"
              className="text-sm font-medium text-[#141413] hover:bg-[#F6F4F0] px-2 py-1 transition-colors truncate max-w-[140px] sm:max-w-[220px] cursor-text text-left"
            >
              {title}
            </button>
          )}

          <span
            title={
              user
                ? isCloudSynced && !cloudDirty
                  ? 'Copia local activa y proyecto sincronizado en la nube.'
                  : 'Guardado automáticamente en este navegador. Subir a la nube es opcional.'
                : 'Guardado automáticamente en este navegador.'
            }
            className="hidden xl:inline text-[11px] text-[#6E6D6A] whitespace-nowrap shrink-0"
          >
            {user
              ? isCloudSynced && !cloudDirty
                ? 'En la nube · copia local'
                : `Local${lastSavedAt ? ` · ${formatSavedTime(lastSavedAt)}` : ''}`
              : `Local · Modo Free${lastSavedAt ? ` · ${formatSavedTime(lastSavedAt)}` : ''}`}
          </span>
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <div className="hidden sm:flex items-center gap-0.5 mr-0.5">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            title="Deshacer (Ctrl+Z)"
            aria-label="Deshacer"
            className="w-8 h-8 flex items-center justify-center text-[#141413] hover:bg-[#F6F4F0] disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer disabled:cursor-default"
          >
            <Undo2 className="w-4 h-4" strokeWidth={1.65} />
          </button>
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            title="Rehacer (Ctrl+Shift+Z)"
            aria-label="Rehacer"
            className="w-8 h-8 flex items-center justify-center text-[#141413] hover:bg-[#F6F4F0] disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer disabled:cursor-default"
          >
            <Redo2 className="w-4 h-4" strokeWidth={1.65} />
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenPreview}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E5E2DC] text-xs font-medium text-[#141413] hover:border-[#141413] hover:bg-[#FAF9F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" strokeWidth={1.7} />
          <span className="hidden sm:inline">Vista previa</span>
        </button>

        {user ? (
          <>
            <button
              type="button"
              onClick={onOpenProjectsModal}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E5E2DC] text-xs font-medium text-[#141413] hover:border-[#141413] hover:bg-[#FAF9F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FolderOpen className="w-3.5 h-3.5" strokeWidth={1.65} />
              <span>Mis proyectos</span>
            </button>

            <button
              type="button"
              onClick={onSaveCloud}
              disabled={savingCloud}
              title="Opcional: guarda una copia sincronizada en tu cuenta"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E5E2DC] text-xs font-medium text-[#141413] hover:border-[#141413] hover:bg-[#FAF9F6] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {savingCloud ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C84B31]" strokeWidth={1.85} />
              ) : (
                <Cloud className="w-3.5 h-3.5 text-[#C84B31]" strokeWidth={1.75} />
              )}
              <span>
                {savingCloud
                  ? 'Subiendo...'
                  : isCloudSynced && !cloudDirty
                  ? 'En la nube'
                  : 'Guardar en la nube'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onOpenProModal('cloud-save')}
              title={`Cuenta: ${user.email}`}
              aria-label="Abrir cuenta"
              className="w-8 h-8 flex items-center justify-center border border-[#E5E2DC] bg-[#FAF9F6] text-[#141413] hover:border-[#141413] transition-colors shrink-0 cursor-pointer"
            >
              <User className="w-3.5 h-3.5" strokeWidth={1.7} />
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => onOpenProModal('cloud-save')}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E5E2DC] text-xs font-medium text-[#141413] hover:border-[#141413] hover:bg-[#FAF9F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Cloud className="w-3.5 h-3.5 text-[#C84B31]" strokeWidth={1.75} />
            <span>Nube (Pro)</span>
          </button>
        )}

        {/* Export ZIP trigger + dropdown popover */}
        <div className="relative" ref={exportPopoverRef}>
          <button
            type="button"
            onClick={() => setExportOpen((o) => !o)}
            disabled={exportState.exporting}
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 bg-[#111111] text-[#FAF9F6] text-xs font-medium hover:bg-[#2A2927] disabled:bg-[#3A3835] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {exportState.exporting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" strokeWidth={2} />
                <span className="tabular-nums">
                  {exportState.current}/{exportState.total}
                </span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" strokeWidth={1.85} />
                <span>Exportar ZIP</span>
                <ChevronDown className="w-3 h-3 opacity-75" strokeWidth={1.85} />
              </>
            )}
          </button>

          {exportOpen && !exportState.exporting && (
            <div
              role="dialog"
              aria-label="Opciones de exportación"
              className="shibui-modal-card absolute right-0 top-full mt-2 w-[300px] bg-[#FAF9F6] border border-[#E5E2DC] shadow-[0_18px_45px_rgba(20,20,19,0.16)] p-4 z-50 text-[#141413]"
            >
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E5E2DC]">
                <span className="text-xs font-semibold">Exportar carrusel</span>
                <span className="text-[10px] font-mono tabular-nums text-[#6E6D6A]">
                  {slideCount} págs · {format}
                </span>
              </div>

              {isProUser ? (
                <div className="space-y-3">
                  <div>
                    <div className="text-[11px] text-[#6E6D6A] mb-1.5">Formato de archivo</div>
                    <div className="grid grid-cols-2 border border-[#E5E2DC] bg-[#FFFFFF] p-0.5">
                      <button
                        type="button"
                        onClick={() => setSelectedExportFormat('png')}
                        className={`py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                          selectedExportFormat === 'png'
                            ? 'bg-[#141413] text-[#FAF9F6]'
                            : 'text-[#6E6D6A] hover:text-[#141413]'
                        }`}
                      >
                        PNG · Alta res.
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedExportFormat('jpg')}
                        className={`py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                          selectedExportFormat === 'jpg'
                            ? 'bg-[#141413] text-[#FAF9F6]'
                            : 'text-[#6E6D6A] hover:text-[#141413]'
                        }`}
                      >
                        JPG · Optimizado
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[#6E6D6A]">
                    <span>Calidad máxima 2x Retina</span>
                    <span className="font-mono tabular-nums text-[#141413]">
                      {proW}×{proH}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setExportOpen(false);
                      onExportZip(selectedExportFormat);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-[#111111] text-[#FAF9F6] text-xs font-medium hover:bg-[#2A2927] transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" strokeWidth={1.85} />
                    <span>
                      Descargar {selectedExportFormat.toUpperCase()} sin marca
                    </span>
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-[#6E6D6A]">
                    <span>PNG estándar 1x · con firma sutil</span>
                    <span className="font-mono tabular-nums text-[#141413]">
                      {formatMeta.width}×{formatMeta.height}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setExportOpen(false);
                      onExportZip('png');
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-[#111111] text-[#FAF9F6] text-xs font-medium hover:bg-[#2A2927] transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" strokeWidth={1.85} />
                    <span>Descargar ZIP (Free)</span>
                  </button>

                  <div className="pt-3 border-t border-[#E5E2DC]">
                    <p className="text-[11px] text-[#6E6D6A] leading-snug mb-2">
                      <span className="font-medium text-[#141413]">SHIBUI Pro</span> incluye
                      exportación en calidad <span className="text-[#141413]">2x Retina</span> sin
                      marca y formato <span className="text-[#141413]">JPG optimizado</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setExportOpen(false);
                        onOpenProModal('export');
                      }}
                      className="text-[11px] font-medium text-[#C84B31] hover:underline underline-offset-4 cursor-pointer"
                    >
                      Activar exportación Pro →
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
