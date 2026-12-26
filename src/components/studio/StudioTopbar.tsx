import { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  Cloud,
  Download,
  FolderOpen,
  Loader2,
  Redo2,
  Undo2,
  User,
} from 'lucide-react';
import type { AuthUser } from '../../utils/api';
import { formatSavedTime } from '../../utils/storage';

interface StudioTopbarProps {
  title: string;
  onTitleChange: (title: string) => void;
  onBackHome: () => void;
  lastSavedAt: string | null;
  user: AuthUser | null;
  isCloudSynced: boolean;
  cloudDirty: boolean;
  savingCloud: boolean;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onOpenProModal: () => void;
  onOpenProjectsModal: () => void;
  onSaveCloud: () => void;
  onExportZip: () => void;
  exportState: { exporting: boolean; current: number; total: number };
}

export function StudioTopbar({
  title,
  onTitleChange,
  onBackHome,
  lastSavedAt,
  user,
  isCloudSynced,
  cloudDirty,
  savingCloud,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onOpenProModal,
  onOpenProjectsModal,
  onSaveCloud,
  onExportZip,
  exportState,
}: StudioTopbarProps) {
  const [editingTitle, setEditingTitle] = useState(false);
  const [draft, setDraft] = useState(title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setDraft(title);
  }, [title]);

  useEffect(() => {
    if (editingTitle) {
      inputRef.current?.select();
    }
  }, [editingTitle]);

  const commitTitle = () => {
    const cleaned = draft.trim() || 'Carrusel sin título';
    onTitleChange(cleaned);
    setDraft(cleaned);
    setEditingTitle(false);
  };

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

          <span className="hidden xl:inline text-[11px] text-[#6E6D6A] whitespace-nowrap shrink-0">
            {user
              ? isCloudSynced && !cloudDirty
                ? 'Sincronizado en la nube'
                : 'Cambios pendientes en la nube'
              : `Guardado localmente · Modo Free${
                  lastSavedAt ? ` · ${formatSavedTime(lastSavedAt)}` : ''
                }`}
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

        {user ? (
          <>
            <button
              type="button"
              onClick={onOpenProjectsModal}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E5E2DC] text-xs font-medium text-[#141413] hover:border-[#141413] hover:bg-[#FAF9F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FolderOpen className="w-3.5 h-3.5" strokeWidth={1.65} />
              <span>Mis proyectos</span>
            </button>

            <button
              type="button"
              onClick={onSaveCloud}
              disabled={savingCloud}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E5E2DC] text-xs font-medium text-[#141413] hover:border-[#141413] hover:bg-[#FAF9F6] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {savingCloud ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C84B31]" strokeWidth={1.85} />
              ) : (
                <Cloud className="w-3.5 h-3.5 text-[#C84B31]" strokeWidth={1.75} />
              )}
              <span>{savingCloud ? 'Guardando...' : 'Guardar en la nube'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenProModal}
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
            onClick={onOpenProModal}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E5E2DC] text-xs font-medium text-[#141413] hover:border-[#141413] hover:bg-[#FAF9F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Cloud className="w-3.5 h-3.5 text-[#C84B31]" strokeWidth={1.75} />
            <span>Guardar en la nube (Pro)</span>
          </button>
        )}

        <button
          type="button"
          onClick={onExportZip}
          disabled={exportState.exporting}
          className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 bg-[#111111] text-[#FAF9F6] text-xs font-medium hover:bg-[#2A2927] disabled:bg-[#3A3835] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {exportState.exporting ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" strokeWidth={2} />
              <span className="tabular-nums">
                Exportando {exportState.current}/{exportState.total}
              </span>
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5" strokeWidth={1.85} />
              <span>Exportar ZIP</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
