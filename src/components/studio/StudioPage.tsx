import { useState, useEffect, useRef, useCallback } from 'react';
import { Check, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import type {
  CanvasElement,
  CarouselProject,
  FormatId,
  Slide,
  TemplateDefinition,
  ToolTab,
  ViewMode,
} from '../../types/shibui';
import { CAROUSEL_FORMATS } from '../../types/shibui';
import {
  createProject,
  updateProject,
  type CloudProjectRecord,
} from '../../utils/api';
import { exportCarouselAsZip, exportSingleSlideAsPng } from '../../utils/exporter';
import { createId } from '../../utils/id';
import { getLastSavedTimestamp, saveGuestProject } from '../../utils/storage';
import { ProModal } from '../common/ProModal';
import { ProjectsModal } from './ProjectsModal';
import { SlideContent } from './SlideContent';
import { StudioBottomBar } from './StudioBottomBar';
import { StudioCanvas } from './StudioCanvas';
import { StudioInspector } from './StudioInspector';
import { StudioLeftPanel } from './StudioLeftPanel';
import { StudioTopbar } from './StudioTopbar';

interface StudioPageProps {
  initialProject: CarouselProject;
  onBackHome: () => void;
}

export function StudioPage({ initialProject, onBackHome }: StudioPageProps) {
  const { user } = useAuth();
  const [project, setProject] = useState<CarouselProject>(initialProject);
  const [history, setHistory] = useState<CarouselProject[]>([initialProject]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const [cloudProjectId, setCloudProjectId] = useState<string | null>(null);
  const [cloudDirty, setCloudDirty] = useState(false);
  const [savingCloud, setSavingCloud] = useState(false);
  const [projectsModalOpen, setProjectsModalOpen] = useState(false);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ToolTab>('templates');
  const [viewMode, setViewMode] = useState<ViewMode>('continuous');
  const [zoom, setZoom] = useState<number>(initialProject.format === '9:16' ? 0.28 : 0.34);
  const [showGuides, setShowGuides] = useState(false);

  const [lastSavedAt, setLastSavedAt] = useState<string | null>(() =>
    getLastSavedTimestamp()
  );
  const [proModalOpen, setProModalOpen] = useState(false);
  const [proModalContext, setProModalContext] = useState<'cloud-save' | 'pro-template'>(
    'cloud-save'
  );
  const [lockedTemplate, setLockedTemplate] = useState<TemplateDefinition | null>(null);
  const isProUser = user?.plan === 'pro';
  const [exportState, setExportState] = useState({
    exporting: false,
    current: 0,
    total: 0,
  });
  const [toast, setToast] = useState<{ message: string; isError?: boolean } | null>(null);

  const exportNodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const projectRef = useRef(project);
  projectRef.current = project;
  const didMountRef = useRef(false);

  const showToast = useCallback((message: string, isError = false) => {
    setToast({ message, isError });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Keep localStorage backup updated automatically (Guest/Free mode & offline safety)
  useEffect(() => {
    if (didMountRef.current) {
      setCloudDirty(true);
    } else {
      didMountRef.current = true;
    }

    const timer = window.setTimeout(() => {
      const ok = saveGuestProject(project);
      if (ok) {
        setLastSavedAt(new Date().toISOString());
      }
    }, 350);
    return () => window.clearTimeout(timer);
  }, [project]);

  const pushHistory = useCallback(
    (nextProject: CarouselProject) => {
      setHistory((prev) => {
        const sliced = prev.slice(0, historyIndex + 1);
        const updated = [...sliced, nextProject];
        return updated.slice(-40);
      });
      setHistoryIndex((prev) => Math.min(prev + 1, 39));
    },
    [historyIndex]
  );

  const commitChange = useCallback(
    (updater: (prev: CarouselProject) => CarouselProject) => {
      setProject((prev) => {
        const next = updater(prev);
        pushHistory(next);
        return next;
      });
    },
    [pushHistory]
  );

  const handleUndo = useCallback(() => {
    if (historyIndex <= 0) return;
    const nextIdx = historyIndex - 1;
    setHistoryIndex(nextIdx);
    setProject(history[nextIdx]);
    setSelectedElementId(null);
  }, [history, historyIndex]);

  const handleRedo = useCallback(() => {
    if (historyIndex >= history.length - 1) return;
    const nextIdx = historyIndex + 1;
    setHistoryIndex(nextIdx);
    setProject(history[nextIdx]);
    setSelectedElementId(null);
  }, [history, historyIndex]);

  // Find selected element across slides
  let selectedElement: CanvasElement | null = null;
  let selectedOwnerIdx = activeSlideIndex;
  if (selectedElementId) {
    for (let i = 0; i < project.slides.length; i++) {
      const found = project.slides[i].elements.find((e) => e.id === selectedElementId);
      if (found) {
        selectedElement = found;
        selectedOwnerIdx = i;
        break;
      }
    }
  }

  const handleUpdateElement = useCallback(
    (
      elementId: string,
      patch: Partial<CanvasElement>,
      options?: { skipHistory?: boolean; targetSlideId?: string }
    ) => {
      const apply = (prev: CarouselProject): CarouselProject => {
        let movingEl: CanvasElement | null = null;

        const mappedSlides = prev.slides.map((slide) => {
          const idx = slide.elements.findIndex((e) => e.id === elementId);
          if (idx === -1) return slide;

          const current = slide.elements[idx];
          const updated = { ...current, ...patch } as CanvasElement;

          if (options?.targetSlideId && options.targetSlideId !== slide.id) {
            movingEl = updated;
            return {
              ...slide,
              elements: slide.elements.filter((e) => e.id !== elementId),
            };
          }

          const nextElements = [...slide.elements];
          nextElements[idx] = updated;
          return { ...slide, elements: nextElements };
        });

        if (movingEl && options?.targetSlideId) {
          return {
            ...prev,
            slides: mappedSlides.map((slide) =>
              slide.id === options.targetSlideId
                ? { ...slide, elements: [...slide.elements, movingEl!] }
                : slide
            ),
          };
        }

        return { ...prev, slides: mappedSlides };
      };

      if (options?.skipHistory) {
        setProject(apply);
      } else {
        commitChange(apply);
      }
    },
    [commitChange]
  );

  const handleCommitHistory = useCallback(() => {
    pushHistory(projectRef.current);
  }, [pushHistory]);

  const handleAddElement = useCallback(
    (element: CanvasElement) => {
      commitChange((prev) => ({
        ...prev,
        slides: prev.slides.map((slide, idx) =>
          idx === activeSlideIndex
            ? { ...slide, elements: [...slide.elements, element] }
            : slide
        ),
      }));
      setSelectedElementId(element.id);
    },
    [activeSlideIndex, commitChange]
  );

  const handleDuplicateElement = useCallback(
    (elementId: string) => {
      const newId = createId('el');
      commitChange((prev) => ({
        ...prev,
        slides: prev.slides.map((slide) => {
          const target = slide.elements.find((e) => e.id === elementId);
          if (!target) return slide;
          const maxZ = Math.max(...slide.elements.map((e) => e.zIndex), 1);
          const clone: CanvasElement = {
            ...target,
            id: newId,
            x: target.x + 32,
            y: target.y + 32,
            zIndex: maxZ + 1,
          };
          return { ...slide, elements: [...slide.elements, clone] };
        }),
      }));
      setSelectedElementId(newId);
    },
    [commitChange]
  );

  const handleDeleteElement = useCallback(
    (elementId: string) => {
      commitChange((prev) => ({
        ...prev,
        slides: prev.slides.map((slide) => ({
          ...slide,
          elements: slide.elements.filter((e) => e.id !== elementId),
        })),
      }));
      setSelectedElementId(null);
    },
    [commitChange]
  );

  const handleLayerAction = useCallback(
    (elementId: string, action: 'front' | 'back' | 'forward' | 'backward') => {
      commitChange((prev) => ({
        ...prev,
        slides: prev.slides.map((slide) => {
          const target = slide.elements.find((e) => e.id === elementId);
          if (!target) return slide;
          const zValues = slide.elements.map((e) => e.zIndex);
          const maxZ = Math.max(...zValues, 1);
          const minZ = Math.min(...zValues, 1);
          let nextZ = target.zIndex;
          if (action === 'front') nextZ = maxZ + 1;
          if (action === 'back') nextZ = Math.max(0, minZ - 1);
          if (action === 'forward') nextZ = target.zIndex + 1;
          if (action === 'backward') nextZ = Math.max(0, target.zIndex - 1);

          return {
            ...slide,
            elements: slide.elements.map((e) =>
              e.id === elementId ? { ...e, zIndex: nextZ } : e
            ),
          };
        }),
      }));
    },
    [commitChange]
  );

  const handleAlignElement = useCallback(
    (
      elementId: string,
      align: 'left' | 'center' | 'right' | 'top' | 'middle' | 'bottom'
    ) => {
      const format = CAROUSEL_FORMATS[project.format];
      commitChange((prev) => ({
        ...prev,
        slides: prev.slides.map((slide) => {
          const el = slide.elements.find((e) => e.id === elementId);
          if (!el) return slide;
          const patch: Partial<CanvasElement> = {};
          if (align === 'left') patch.x = 84;
          if (align === 'center') patch.x = Math.round((format.width - el.width) / 2);
          if (align === 'right') patch.x = format.width - el.width - 84;
          if (align === 'top') patch.y = 84;
          if (align === 'middle') patch.y = Math.round((format.height - el.height) / 2);
          if (align === 'bottom') patch.y = format.height - el.height - 84;

          return {
            ...slide,
            elements: slide.elements.map((e) =>
              e.id === elementId ? ({ ...e, ...patch } as CanvasElement) : e
            ),
          };
        }),
      }));
    },
    [commitChange, project.format]
  );

  // Slide management
  const handleAddSlide = () => {
    const newSlide: Slide = {
      id: createId('s'),
      label: `Página ${String(project.slides.length + 1).padStart(2, '0')}`,
      backgroundColor: '#FAF9F6',
      paperTexture: true,
      elements: [],
    };
    commitChange((prev) => ({ ...prev, slides: [...prev.slides, newSlide] }));
    setActiveSlideIndex(project.slides.length);
    setSelectedElementId(null);
  };

  const handleDuplicateSlide = (idx: number) => {
    const source = project.slides[idx];
    if (!source) return;
    const newSlideId = createId('s');
    const copy: Slide = {
      ...source,
      id: newSlideId,
      label: `${source.label} (copia)`,
      elements: source.elements.map((el) => ({
        ...el,
        id: createId('el'),
        slideId: newSlideId,
      })),
    };
    commitChange((prev) => {
      const next = [...prev.slides];
      next.splice(idx + 1, 0, copy);
      return { ...prev, slides: next };
    });
    setActiveSlideIndex(idx + 1);
    setSelectedElementId(null);
  };

  const handleDeleteSlide = (idx: number) => {
    if (project.slides.length <= 1) return;
    commitChange((prev) => ({
      ...prev,
      slides: prev.slides.filter((_, i) => i !== idx),
    }));
    setActiveSlideIndex((curr) => Math.max(0, curr >= idx ? curr - 1 : curr));
    setSelectedElementId(null);
  };

  const handleMoveSlide = (idx: number, direction: -1 | 1) => {
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= project.slides.length) return;
    commitChange((prev) => {
      const next = [...prev.slides];
      const [moved] = next.splice(idx, 1);
      next.splice(targetIdx, 0, moved);
      return { ...prev, slides: next };
    });
    setActiveSlideIndex(targetIdx);
  };

  const handleLoadTemplate = (template: TemplateDefinition) => {
    if (template.isPro && !isProUser) {
      setLockedTemplate(template);
      setProModalContext('pro-template');
      setProModalOpen(true);
      return;
    }
    const nextProject = template.createProject();
    setProject(nextProject);
    setHistory([nextProject]);
    setHistoryIndex(0);
    setCloudProjectId(null);
    setCloudDirty(true);
    setActiveSlideIndex(0);
    setSelectedElementId(null);
    setZoom(nextProject.format === '9:16' ? 0.28 : 0.34);
    showToast(`Plantilla «${template.name}» cargada.`);
  };

  const handleChangeFormat = (format: FormatId) => {
    if (format === project.format) return;
    commitChange((prev) => ({ ...prev, format }));
    setZoom(format === '9:16' ? 0.28 : 0.34);
  };

  const handleFitZoom = () => {
    if (viewMode === 'focused') {
      setZoom(project.format === '9:16' ? 0.32 : 0.44);
    } else {
      setZoom(project.format === '9:16' ? 0.26 : 0.32);
    }
  };

  // Cloud persistence (Neon DB)
  const handleSaveCloud = async () => {
    if (!user) {
      setProModalOpen(true);
      return;
    }

    setSavingCloud(true);
    try {
      const firstImage = project.slides
        .flatMap((s) => s.elements)
        .find((el) => el.type === 'image' && el.src.startsWith('http'));

      if (cloudProjectId) {
        const updated = await updateProject(cloudProjectId, {
          title: project.title,
          format: project.format,
          data: project,
          thumbnail_url: firstImage && firstImage.type === 'image' ? firstImage.src : null,
        });
        setCloudProjectId(updated.id);
        setCloudDirty(false);
        showToast('Proyecto actualizado en la nube.');
      } else {
        const created = await createProject({
          title: project.title,
          format: project.format,
          data: project,
          thumbnail_url: firstImage && firstImage.type === 'image' ? firstImage.src : null,
        });
        setCloudProjectId(created.id);
        setCloudDirty(false);
        showToast('Proyecto guardado en la nube.');
      }
    } catch (err) {
      showToast(
        err instanceof Error
          ? err.message
          : 'No se pudo guardar en la nube. Tu copia local sigue intacta.',
        true
      );
    } finally {
      setSavingCloud(false);
    }
  };

  const handleOpenCloudProject = (record: CloudProjectRecord) => {
    if (!record.data || !Array.isArray(record.data.slides)) {
      showToast('El proyecto no contiene diapositivas válidas.', true);
      return;
    }
    const hydrated: CarouselProject = {
      ...record.data,
      title: record.title,
      format: record.format,
      updatedAt: record.updated_at,
    };
    setProject(hydrated);
    setHistory([hydrated]);
    setHistoryIndex(0);
    setCloudProjectId(record.id);
    setCloudDirty(false);
    setActiveSlideIndex(0);
    setSelectedElementId(null);
    setZoom(hydrated.format === '9:16' ? 0.28 : 0.34);
    showToast(`«${record.title}» abierto desde la nube.`);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const inInput =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        if (inInput) return;
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
        return;
      }

      if (inInput) return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'd' && selectedElementId) {
        e.preventDefault();
        handleDuplicateElement(selectedElementId);
        return;
      }

      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedElementId) {
        e.preventDefault();
        handleDeleteElement(selectedElementId);
        return;
      }

      if (e.key === 'Escape') {
        setSelectedElementId(null);
        return;
      }

      if (
        selectedElementId &&
        ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)
      ) {
        e.preventDefault();
        const step = e.shiftKey ? 16 : 2;
        const owner = projectRef.current.slides[selectedOwnerIdx];
        const el = owner?.elements.find((i) => i.id === selectedElementId);
        if (!el) return;
        const patch: Partial<CanvasElement> = {};
        if (e.key === 'ArrowLeft') patch.x = el.x - step;
        if (e.key === 'ArrowRight') patch.x = el.x + step;
        if (e.key === 'ArrowUp') patch.y = el.y - step;
        if (e.key === 'ArrowDown') patch.y = el.y + step;
        handleUpdateElement(selectedElementId, patch);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    selectedElementId,
    selectedOwnerIdx,
    handleUndo,
    handleRedo,
    handleDuplicateElement,
    handleDeleteElement,
    handleUpdateElement,
  ]);

  // High-resolution ZIP export
  const handleExportZip = async () => {
    setExportState({ exporting: true, current: 1, total: project.slides.length });
    try {
      const { count } = await exportCarouselAsZip({
        project,
        slideNodes: exportNodeRefs.current.slice(0, project.slides.length),
        pixelRatio: 1,
        onProgress: (current, total) => {
          setExportState({ exporting: true, current, total });
        },
      });
      showToast(`ZIP descargado con ${count} diapositivas en alta resolución.`);
    } catch (err) {
      console.error('Error al exportar ZIP:', err);
      showToast(
        'No se pudieron exportar algunas imágenes externas. Usa fotos subidas o del archivo local.',
        true
      );
    } finally {
      setExportState({ exporting: false, current: 0, total: 0 });
    }
  };

  const handleExportCurrentSlide = async () => {
    const node = exportNodeRefs.current[activeSlideIndex];
    if (!node) return;
    try {
      await exportSingleSlideAsPng(node, project, activeSlideIndex, 1);
      showToast(
        `Diapositiva ${String(activeSlideIndex + 1).padStart(2, '0')} descargada en PNG.`
      );
    } catch (err) {
      console.error('Error al exportar diapositiva:', err);
      showToast('No se pudo exportar la diapositiva.', true);
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#F6F4F0] text-[#141413]">
      <StudioTopbar
        title={project.title}
        onTitleChange={(title) => commitChange((prev) => ({ ...prev, title }))}
        onBackHome={onBackHome}
        lastSavedAt={lastSavedAt}
        user={user}
        isCloudSynced={Boolean(cloudProjectId)}
        cloudDirty={cloudDirty}
        savingCloud={savingCloud}
        canUndo={historyIndex > 0}
        canRedo={historyIndex < history.length - 1}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onOpenProModal={() => {
          setLockedTemplate(null);
          setProModalContext('cloud-save');
          setProModalOpen(true);
        }}
        onOpenProjectsModal={() => setProjectsModalOpen(true)}
        onSaveCloud={handleSaveCloud}
        onExportZip={handleExportZip}
        exportState={exportState}
      />

      <div className="flex-1 flex min-h-0 overflow-hidden">
        <StudioLeftPanel
          activeTab={activeTab}
          onTabChange={setActiveTab}
          project={project}
          activeSlideIndex={activeSlideIndex}
          isAuthenticated={Boolean(user)}
          isProUser={isProUser}
          onNotify={showToast}
          onAddElement={handleAddElement}
          onLoadTemplate={handleLoadTemplate}
          onChangeFormat={handleChangeFormat}
          onUpdateSlideBg={(backgroundColor, paperTexture) =>
            commitChange((prev) => ({
              ...prev,
              slides: prev.slides.map((s, idx) =>
                idx === activeSlideIndex ? { ...s, backgroundColor, paperTexture } : s
              ),
            }))
          }
          onApplyBgAll={(backgroundColor, paperTexture) => {
            commitChange((prev) => ({
              ...prev,
              slides: prev.slides.map((s) => ({ ...s, backgroundColor, paperTexture })),
            }));
            showToast('Fondo aplicado a todas las diapositivas.');
          }}
        />

        <StudioCanvas
          project={project}
          activeSlideIndex={activeSlideIndex}
          selectedElementId={selectedElementId}
          viewMode={viewMode}
          zoom={zoom}
          showGuides={showGuides}
          onSelectSlide={setActiveSlideIndex}
          onSelectElement={(id, ownerIdx) => {
            setSelectedElementId(id);
            if (typeof ownerIdx === 'number') {
              setActiveSlideIndex(ownerIdx);
            }
          }}
          onUpdateElement={handleUpdateElement}
          onCommitHistory={handleCommitHistory}
        />

        <StudioInspector
          project={project}
          activeSlideIndex={activeSlideIndex}
          selectedElement={selectedElement}
          onSelectElement={setSelectedElementId}
          onUpdateElement={(id, patch) => handleUpdateElement(id, patch)}
          onDuplicateElement={handleDuplicateElement}
          onDeleteElement={handleDeleteElement}
          onLayerAction={handleLayerAction}
          onAlignElement={handleAlignElement}
          onUpdateSlideBg={(backgroundColor, paperTexture) =>
            commitChange((prev) => ({
              ...prev,
              slides: prev.slides.map((s, idx) =>
                idx === activeSlideIndex ? { ...s, backgroundColor, paperTexture } : s
              ),
            }))
          }
          onUpdateSlideLabel={(label) =>
            commitChange((prev) => ({
              ...prev,
              slides: prev.slides.map((s, idx) =>
                idx === activeSlideIndex ? { ...s, label } : s
              ),
            }))
          }
          onChangeFormat={handleChangeFormat}
          onExportCurrentSlide={handleExportCurrentSlide}
        />
      </div>

      <StudioBottomBar
        project={project}
        activeSlideIndex={activeSlideIndex}
        onSelectSlide={(idx) => {
          setActiveSlideIndex(idx);
          setSelectedElementId(null);
        }}
        onAddSlide={handleAddSlide}
        onDuplicateSlide={handleDuplicateSlide}
        onDeleteSlide={handleDeleteSlide}
        onMoveSlide={handleMoveSlide}
        viewMode={viewMode}
        onViewModeChange={(mode) => {
          setViewMode(mode);
          setZoom(
            mode === 'focused'
              ? project.format === '9:16'
                ? 0.32
                : 0.44
              : project.format === '9:16'
              ? 0.26
              : 0.32
          );
        }}
        zoom={zoom}
        onZoomChange={setZoom}
        onFitZoom={handleFitZoom}
        showGuides={showGuides}
        onToggleGuides={() => setShowGuides((g) => !g)}
      />

      {/* Hidden offscreen native-resolution (1080×H) export stage */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-[-99999px] pointer-events-none opacity-100"
      >
        {project.slides.map((slide, idx) => (
          <SlideContent
            key={`export_${slide.id}`}
            ref={(el) => {
              exportNodeRefs.current[idx] = el;
            }}
            project={project}
            slideIndex={idx}
          />
        ))}
      </div>

      <ProModal
        open={proModalOpen}
        onClose={() => {
          setProModalOpen(false);
          setLockedTemplate(null);
        }}
        context={proModalContext}
        lockedTemplateName={lockedTemplate?.name || null}
        onAuthSuccess={() => {
          if (lockedTemplate) {
            const nextProject = lockedTemplate.createProject();
            setProject(nextProject);
            setHistory([nextProject]);
            setHistoryIndex(0);
            setCloudProjectId(null);
            setCloudDirty(true);
            setActiveSlideIndex(0);
            setSelectedElementId(null);
            setZoom(nextProject.format === '9:16' ? 0.28 : 0.34);
            showToast(`Plantilla Pro «${lockedTemplate.name}» desbloqueada.`);
            setLockedTemplate(null);
          } else {
            showToast('Sesión iniciada. Ya puedes guardar en la nube.');
          }
        }}
      />

      <ProjectsModal
        open={projectsModalOpen}
        onClose={() => setProjectsModalOpen(false)}
        activeCloudProjectId={cloudProjectId}
        onOpenProject={handleOpenCloudProject}
        onDeletedActiveProject={() => {
          setCloudProjectId(null);
          setCloudDirty(true);
          showToast('Proyecto eliminado de la nube.');
        }}
      />

      {/* Quiet toast feedback */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-32 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium shadow-lg border ${
            toast.isError
              ? 'bg-[#C84B31] text-[#FAF9F6] border-[#A73A23]'
              : 'bg-[#141413] text-[#FAF9F6] border-[#2A2927]'
          }`}
        >
          <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Cerrar aviso"
            className="ml-1 opacity-70 hover:opacity-100 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
