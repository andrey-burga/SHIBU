import { useCallback, useEffect, useState } from 'react';
import { FolderOpen, Loader2, Trash2, X } from 'lucide-react';
import {
  deleteProject,
  listProjects,
  type CloudProjectRecord,
} from '../../utils/api';

interface ProjectsModalProps {
  open: boolean;
  onClose: () => void;
  activeCloudProjectId: string | null;
  onOpenProject: (record: CloudProjectRecord) => void;
  onDeletedActiveProject: (deletedId: string) => void;
}

export function ProjectsModal({
  open,
  onClose,
  activeCloudProjectId,
  onOpenProject,
  onDeletedActiveProject,
}: ProjectsModalProps) {
  const [projects, setProjects] = useState<CloudProjectRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const items = await listProjects();
      setProjects(items);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudieron cargar tus proyectos.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (open) {
      void load();
    }
  }, [open, load]);

  if (!open) return null;

  const handleDelete = async (record: CloudProjectRecord) => {
    setDeletingId(record.id);
    setError(null);
    try {
      await deleteProject(record.id);
      setProjects((prev) => prev.filter((item) => item.id !== record.id));
      if (activeCloudProjectId === record.id) {
        onDeletedActiveProject(record.id);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudo eliminar el proyecto.'
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div
      className="shibui-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/45 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shibui-projects-title"
      onClick={onClose}
    >
      <div
        className="shibui-modal-card w-full max-w-xl bg-[#FAF9F6] border border-[#E5E2DC] text-[#141413] p-6 md:p-8 relative max-h-[82vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar mis proyectos"
          className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center text-[#6E6D6A] hover:text-[#141413] hover:bg-[#ECE8E0] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" strokeWidth={1.75} />
        </button>

        <p className="text-xs tracking-[0.12em] uppercase text-[#6E6D6A] mb-2">
          Nube · SHIBUI Pro
        </p>
        <h2
          id="shibui-projects-title"
          className="font-editorial text-2xl md:text-3xl font-medium text-[#141413] mb-5"
        >
          Mis proyectos
        </h2>

        {error && (
          <div className="mb-4 px-3.5 py-2.5 bg-[#C84B31]/8 border border-[#C84B31]/30 text-xs text-[#A3361F]">
            {error}
          </div>
        )}

        <div className="flex-1 overflow-y-auto shibui-scroll border-t border-[#E5E2DC] pt-4">
          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center gap-2 text-xs text-[#6E6D6A]">
              <Loader2 className="w-5 h-5 animate-spin" strokeWidth={1.6} />
              <span>Cargando proyectos desde la nube...</span>
            </div>
          ) : projects.length === 0 ? (
            <div className="py-12 text-center">
              <FolderOpen
                className="w-7 h-7 mx-auto text-[#9A9790] mb-3"
                strokeWidth={1.4}
              />
              <p className="text-sm text-[#141413] font-medium mb-1">
                Aún no tienes proyectos guardados
              </p>
              <p className="text-xs text-[#6E6D6A]">
                Usa «Guardar en la nube» en la barra superior para sincronizar este carrusel.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#E5E2DC]">
              {projects.map((record) => {
                const isActive = record.id === activeCloudProjectId;
                const slideCount = Array.isArray(record.data?.slides)
                  ? record.data.slides.length
                  : 0;
                const updatedLabel = new Date(record.updated_at).toLocaleDateString(
                  'es-ES',
                  {
                    day: '2-digit',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                  }
                );

                return (
                  <div
                    key={record.id}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onOpenProject(record);
                        onClose();
                      }}
                      className="min-w-0 flex-1 text-left group cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-editorial text-lg font-medium text-[#141413] group-hover:text-[#C84B31] transition-colors truncate">
                          {record.title}
                        </span>
                        {isActive && (
                          <span className="text-[10px] font-medium text-[#C84B31] shrink-0">
                            Abierto
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[#6E6D6A] mt-0.5 tabular-nums">
                        <span>{record.format}</span>
                        <span aria-hidden="true">·</span>
                        <span>{slideCount} diapositivas</span>
                        <span aria-hidden="true">·</span>
                        <span>{updatedLabel}</span>
                      </div>
                    </button>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          onOpenProject(record);
                          onClose();
                        }}
                        className="px-3 py-1.5 text-xs font-medium border border-[#E5E2DC] bg-[#FFFFFF] hover:border-[#141413] text-[#141413] transition-colors cursor-pointer"
                      >
                        Abrir
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(record)}
                        disabled={deletingId === record.id}
                        aria-label={`Eliminar ${record.title}`}
                        className="w-8 h-8 flex items-center justify-center border border-[#E5E2DC] bg-[#FFFFFF] text-[#6E6D6A] hover:border-[#C84B31] hover:text-[#C84B31] transition-colors cursor-pointer disabled:opacity-40"
                      >
                        {deletingId === record.id ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="w-3.5 h-3.5" strokeWidth={1.6} />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
