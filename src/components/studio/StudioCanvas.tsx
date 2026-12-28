import { useState, useRef, useEffect } from 'react';
import type { CanvasElement, CarouselProject, ViewMode } from '../../types/shibui';
import { CAROUSEL_FORMATS } from '../../types/shibui';
import { clampSlideIndexForGlobalX } from '../../utils/panorama';
import { isDarkHex } from '../../utils/storage';
import { SlideElementRenderer } from './SlideElementRenderer';

interface StudioCanvasProps {
  project: CarouselProject;
  activeSlideIndex: number;
  selectedElementId: string | null;
  viewMode: ViewMode;
  zoom: number;
  showGuides: boolean;
  showSafeZones: boolean;
  onSelectSlide: (index: number) => void;
  onSelectElement: (elementId: string | null, slideIndex?: number) => void;
  onUpdateElement: (
    elementId: string,
    patch: Partial<CanvasElement>,
    options?: { skipHistory?: boolean; targetSlideId?: string }
  ) => void;
  onCommitHistory: () => void;
  onReplaceImageFile?: (elementId: string, file: File) => void;
}

type ResizeHandle = 'nw' | 'ne' | 'sw' | 'se' | 'e' | 'w';

interface DragSession {
  mode: 'move' | 'resize';
  handle?: ResizeHandle;
  elementId: string;
  ownerSlideIndex: number;
  startPointerX: number;
  startPointerY: number;
  startGlobalX: number;
  startY: number;
  startWidth: number;
  startHeight: number;
  startFontSize?: number;
  elementType: CanvasElement['type'];
  moved: boolean;
}

interface SnapLine {
  orientation: 'v' | 'h';
  position: number;
}

export function StudioCanvas({
  project,
  activeSlideIndex,
  selectedElementId,
  viewMode,
  zoom,
  showGuides,
  showSafeZones,
  onSelectSlide,
  onSelectElement,
  onUpdateElement,
  onCommitHistory,
  onReplaceImageFile,
}: StudioCanvasProps) {
  const format = CAROUSEL_FORMATS[project.format];
  const slideWidth = format.width;
  const slideHeight = format.height;
  const worldWidth =
    viewMode === 'continuous' ? project.slides.length * slideWidth : slideWidth;

  const [editingTextId, setEditingTextId] = useState<string | null>(null);
  const [snapLines, setSnapLines] = useState<SnapLine[]>([]);
  const [dropTargetId, setDropTargetId] = useState<string | null>(null);
  const dragRef = useRef<DragSession | null>(null);

  useEffect(() => {
    if (selectedElementId !== editingTextId) {
      setEditingTextId(null);
    }
  }, [selectedElementId, editingTextId]);

  const beginMove = (
    e: React.PointerEvent,
    el: CanvasElement,
    ownerSlideIndex: number
  ) => {
    if (editingTextId === el.id) return;
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);

    onSelectSlide(ownerSlideIndex);
    onSelectElement(el.id, ownerSlideIndex);

    const startGlobalX =
      viewMode === 'continuous' ? ownerSlideIndex * slideWidth + el.x : el.x;

    dragRef.current = {
      mode: 'move',
      elementId: el.id,
      ownerSlideIndex,
      startPointerX: e.clientX,
      startPointerY: e.clientY,
      startGlobalX,
      startY: el.y,
      startWidth: el.width,
      startHeight: el.height,
      elementType: el.type,
      moved: false,
    };
  };

  const beginResize = (
    e: React.PointerEvent,
    el: CanvasElement,
    ownerSlideIndex: number,
    handle: ResizeHandle
  ) => {
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);

    const startGlobalX =
      viewMode === 'continuous' ? ownerSlideIndex * slideWidth + el.x : el.x;

    dragRef.current = {
      mode: 'resize',
      handle,
      elementId: el.id,
      ownerSlideIndex,
      startPointerX: e.clientX,
      startPointerY: e.clientY,
      startGlobalX,
      startY: el.y,
      startWidth: el.width,
      startHeight: el.height,
      startFontSize: el.type === 'text' ? el.fontSize : undefined,
      elementType: el.type,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const session = dragRef.current;
    if (!session) return;

    const dx = (e.clientX - session.startPointerX) / zoom;
    const dy = (e.clientY - session.startPointerY) / zoom;

    if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
      session.moved = true;
    }

    if (session.mode === 'move') {
      let nextGlobalX = session.startGlobalX + dx;
      let nextY = session.startY + dy;

      const guides: SnapLine[] = [];
      const SNAP_THRESHOLD = 10;

      // Horizontal snap against every visible slide center & margins
      const elCenterX = nextGlobalX + session.startWidth / 2;
      const slideIdxForSnap =
        viewMode === 'continuous'
          ? clampSlideIndexForGlobalX(elCenterX, slideWidth, project.slides.length)
          : 0;
      const slideOriginX = slideIdxForSnap * slideWidth;
      const centerLineX = slideOriginX + slideWidth / 2;
      const marginLeftX = slideOriginX + 84;
      const marginRightX = slideOriginX + slideWidth - 84;

      if (Math.abs(elCenterX - centerLineX) < SNAP_THRESHOLD) {
        nextGlobalX = centerLineX - session.startWidth / 2;
        guides.push({ orientation: 'v', position: centerLineX });
      } else if (Math.abs(nextGlobalX - marginLeftX) < SNAP_THRESHOLD) {
        nextGlobalX = marginLeftX;
        guides.push({ orientation: 'v', position: marginLeftX });
      } else if (
        Math.abs(nextGlobalX + session.startWidth - marginRightX) < SNAP_THRESHOLD
      ) {
        nextGlobalX = marginRightX - session.startWidth;
        guides.push({ orientation: 'v', position: marginRightX });
      }

      // Vertical center snap
      const elCenterY = nextY + session.startHeight / 2;
      if (Math.abs(elCenterY - slideHeight / 2) < SNAP_THRESHOLD) {
        nextY = slideHeight / 2 - session.startHeight / 2;
        guides.push({ orientation: 'h', position: slideHeight / 2 });
      }

      setSnapLines(guides);

      const ownerOriginX =
        viewMode === 'continuous' ? session.ownerSlideIndex * slideWidth : 0;
      const localX = Math.round(nextGlobalX - ownerOriginX);

      onUpdateElement(
        session.elementId,
        {
          x: localX,
          y: Math.round(nextY),
        },
        { skipHistory: true }
      );
      return;
    }

    // Resize mode
    const handle = session.handle || 'se';
    const minW = session.elementType === 'shape' ? 2 : 40;
    const minH = session.elementType === 'shape' ? 2 : 24;

    let nextGlobalX = session.startGlobalX;
    let nextY = session.startY;
    let nextW = session.startWidth;
    let nextH = session.startHeight;

    if (handle.includes('e')) {
      nextW = Math.max(minW, session.startWidth + dx);
    }
    if (handle.includes('s')) {
      nextH = Math.max(minH, session.startHeight + dy);
    }
    if (handle.includes('w')) {
      const clampedW = Math.max(minW, session.startWidth - dx);
      nextGlobalX = session.startGlobalX + (session.startWidth - clampedW);
      nextW = clampedW;
    }
    if (handle.includes('n')) {
      const clampedH = Math.max(minH, session.startHeight - dy);
      nextY = session.startY + (session.startHeight - clampedH);
      nextH = clampedH;
    }

    const ownerOriginX =
      viewMode === 'continuous' ? session.ownerSlideIndex * slideWidth : 0;

    const patch: Partial<CanvasElement> = {
      x: Math.round(nextGlobalX - ownerOriginX),
      y: Math.round(nextY),
      width: Math.round(nextW),
      height: Math.round(nextH),
    };

    onUpdateElement(session.elementId, patch, { skipHistory: true });
  };

  const handlePointerUp = () => {
    const session = dragRef.current;
    if (!session) return;
    dragRef.current = null;
    setSnapLines([]);

    if (session.moved) {
      // In continuous view, re-parent the element cleanly if its center crossed to another slide
      if (viewMode === 'continuous' && session.mode === 'move') {
        const ownerSlide = project.slides[session.ownerSlideIndex];
        const el = ownerSlide?.elements.find((item) => item.id === session.elementId);
        if (el) {
          const globalX = session.ownerSlideIndex * slideWidth + el.x;
          const centerX = globalX + el.width / 2;
          const newOwnerIdx = clampSlideIndexForGlobalX(
            centerX,
            slideWidth,
            project.slides.length
          );
          if (newOwnerIdx !== session.ownerSlideIndex) {
            const newOwnerSlide = project.slides[newOwnerIdx];
            const newLocalX = Math.round(globalX - newOwnerIdx * slideWidth);
            onUpdateElement(
              el.id,
              { x: newLocalX, slideId: newOwnerSlide.id },
              { targetSlideId: newOwnerSlide.id }
            );
            onSelectSlide(newOwnerIdx);
            return;
          }
        }
      }
      onCommitHistory();
    }
  };

  // Elements to display in the active interactive plane
  const displayedSlides =
    viewMode === 'continuous'
      ? project.slides.map((slide, idx) => ({ slide, idx, offsetX: idx * slideWidth }))
      : [
          {
            slide: project.slides[activeSlideIndex],
            idx: activeSlideIndex,
            offsetX: 0,
          },
        ].filter((item) => Boolean(item.slide));

  // Build world-space interactive elements list (in continuous view, all elements live in one seamless plane so cross-slide images never duplicate or clip!)
  const interactiveElements: {
    el: CanvasElement;
    ownerIdx: number;
    left: number;
    top: number;
  }[] = [];

  if (viewMode === 'continuous') {
    project.slides.forEach((slide, ownerIdx) => {
      slide.elements.forEach((el) => {
        interactiveElements.push({
          el,
          ownerIdx,
          left: ownerIdx * slideWidth + el.x,
          top: el.y,
        });
      });
    });
  } else {
    const frameStart = activeSlideIndex * slideWidth;
    const frameEnd = frameStart + slideWidth;
    project.slides.forEach((slide, ownerIdx) => {
      slide.elements.forEach((el) => {
        const globalX = ownerIdx * slideWidth + el.x;
        const globalEnd = globalX + el.width;
        const rotPad = el.rotation !== 0 ? Math.max(el.width, el.height) * 0.25 : 0;
        if (globalEnd + rotPad > frameStart && globalX - rotPad < frameEnd) {
          interactiveElements.push({
            el,
            ownerIdx,
            left: globalX - frameStart,
            top: el.y,
          });
        }
      });
    });
  }

  interactiveElements.sort((a, b) => a.el.zIndex - b.el.zIndex);

  const selectedEntry = interactiveElements.find((i) => i.el.id === selectedElementId);

  const handleSize = Math.max(8, Math.round(10 / zoom));
  const outlineWidth = Math.max(1.2, 2 / zoom);

  return (
    <main
      className="flex-1 min-w-0 min-h-0 overflow-auto shibui-scroll bg-[#EAE6DE] relative flex items-start px-12 sm:px-16 py-12 md:py-14"
      onPointerDown={() => {
        setEditingTextId(null);
        onSelectElement(null);
      }}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <div
        key={viewMode}
        className="shibui-canvas-mode relative shrink-0 mx-auto my-auto"
        style={{
          width: `${worldWidth * zoom}px`,
          height: `${(slideHeight + 68) * zoom}px`,
        }}
      >
        {/* Scaled artboard wrapper */}
        <div
          className="origin-top-left relative"
          style={{
            width: `${worldWidth}px`,
            height: `${slideHeight}px`,
            transform: `scale(${zoom})`,
          }}
        >
          {/* Slide labels positioned cleanly above each frame */}
          <div className="flex" style={{ height: '52px', marginTop: '-52px', marginBottom: '0px' }}>
            {displayedSlides.map(({ slide, idx }) => {
              const isActive = idx === activeSlideIndex;
              return (
                <button
                  key={`label_${slide.id}`}
                  type="button"
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    onSelectSlide(idx);
                    onSelectElement(null);
                  }}
                  style={{ width: `${slideWidth}px` }}
                  className="text-left flex items-end pb-3 px-2 cursor-pointer"
                >
                  <span
                    className={`font-mono tracking-[0.04em] tabular-nums transition-colors ${
                      isActive ? 'text-[#141413] font-medium' : 'text-[#6E6D6A]'
                    }`}
                    style={{ fontSize: `${Math.min(34, Math.max(18, 13 / zoom))}px` }}
                  >
                    {String(idx + 1).padStart(2, '0')} · {slide.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Slide background sheets */}
          <div
            className={`relative flex shadow-[0_20px_50px_rgba(20,20,19,0.1)] ${
              viewMode === 'focused' ? 'overflow-hidden' : ''
            }`}
            style={{ width: `${worldWidth}px`, height: `${slideHeight}px` }}
          >
            {displayedSlides.map(({ slide, idx }) => {
              const isActive = idx === activeSlideIndex;
              return (
                <div
                  key={slide.id}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    setEditingTextId(null);
                    onSelectSlide(idx);
                    onSelectElement(null);
                  }}
                  className={`relative shrink-0 ${slide.paperTexture ? 'shibui-paper-grain' : ''}`}
                  style={{
                    width: `${slideWidth}px`,
                    height: `${slideHeight}px`,
                    backgroundColor: slide.backgroundColor,
                  }}
                >
                  {showGuides && (
                    <div className="absolute inset-0 pointer-events-none z-10">
                      <div className="absolute top-0 bottom-0 left-[84px] right-[84px] border-x border-dashed border-[#C84B31]/30" />
                      <div className="absolute top-0 bottom-0 left-1/2 w-px bg-[#C84B31]/20" />
                      <div className="absolute left-0 right-0 top-1/2 h-px bg-[#C84B31]/20" />
                    </div>
                  )}

                  {showSafeZones && (
                    <div
                      data-export-ignore="true"
                      className="absolute inset-0 pointer-events-none z-40"
                    >
                      {project.format === '9:16' ? (
                        <>
                          {/* Top IG Story UI overlay zone (250px) */}
                          <div
                            className="absolute top-0 left-0 right-0 flex items-end justify-center pb-4 border-b-2 border-dashed border-[#C84B31]/65 bg-[#C84B31]/[0.09]"
                            style={{ height: '250px' }}
                          >
                            <span
                              className="font-mono uppercase tracking-[0.08em] text-[#A3361F] bg-[#FAF9F6]/85 px-3 py-1"
                              style={{ fontSize: `${Math.min(28, Math.max(18, 10 / zoom))}px` }}
                            >
                              Cabecera IG · 250px
                            </span>
                          </div>
                          {/* Bottom IG Story reply bar zone (320px) */}
                          <div
                            className="absolute bottom-0 left-0 right-0 flex items-start justify-center pt-4 border-t-2 border-dashed border-[#C84B31]/65 bg-[#C84B31]/[0.09]"
                            style={{ height: '320px' }}
                          >
                            <span
                              className="font-mono uppercase tracking-[0.08em] text-[#A3361F] bg-[#FAF9F6]/85 px-3 py-1"
                              style={{ fontSize: `${Math.min(28, Math.max(18, 10 / zoom))}px` }}
                            >
                              Interfaz inferior IG · 320px
                            </span>
                          </div>
                          {/* Side safe margins (64px) */}
                          <div className="absolute top-[250px] bottom-[320px] left-[64px] right-[64px] border-x border-dashed border-[#C84B31]/45" />
                        </>
                      ) : (
                        <>
                          {/* Feed 4:5 safe margin frame (64px) */}
                          <div className="absolute inset-[64px] border border-dashed border-[#C84B31]/55" />
                          {/* IG carousel page counter area (top-right) */}
                          <div
                            className="absolute top-[36px] right-[36px] flex items-center justify-center border border-dashed border-[#C84B31]/75 bg-[#C84B31]/[0.12]"
                            style={{ width: '132px', height: '62px', borderRadius: '999px' }}
                          >
                            <span
                              className="font-mono text-[#A3361F]"
                              style={{ fontSize: `${Math.min(24, Math.max(16, 9 / zoom))}px` }}
                            >
                              1/N
                            </span>
                          </div>
                          {/* IG subtle safe label */}
                          <div className="absolute bottom-[18px] left-1/2 -translate-x-1/2">
                            <span
                              className="font-mono uppercase tracking-[0.08em] text-[#A3361F] bg-[#FAF9F6]/85 px-2.5 py-0.5 whitespace-nowrap"
                              style={{ fontSize: `${Math.min(22, Math.max(16, 9 / zoom))}px` }}
                            >
                              Zona segura feed 4:5
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  {project.autoPagination && (
                    <div
                      className="absolute left-[68px] right-[68px] bottom-[52px] flex items-center justify-between pointer-events-none z-20"
                      style={{
                        color: isDarkHex(slide.backgroundColor)
                          ? '#FAF9F6'
                          : project.brandKit?.secondaryColor || '#141413',
                        opacity: 0.72,
                      }}
                    >
                      <span
                        className="font-mono tabular-nums tracking-[0.08em]"
                        style={{ fontSize: '23px' }}
                      >
                        {String(idx + 1).padStart(2, '0')} /{' '}
                        {String(project.slides.length).padStart(2, '0')}
                      </span>
                      {idx < project.slides.length - 1 && (
                        <span
                          className="leading-none"
                          style={{
                            fontSize: '30px',
                            color:
                              project.brandKit?.accentColor ||
                              (isDarkHex(slide.backgroundColor) ? '#FAF9F6' : '#141413'),
                          }}
                        >
                          →
                        </span>
                      )}
                    </div>
                  )}

                  {/* Active slide frame hairline highlight */}
                  {isActive && viewMode === 'continuous' && (
                    <div
                      className="absolute inset-0 pointer-events-none z-30"
                      style={{
                        boxShadow: `inset 0 0 0 ${Math.max(2, 2.5 / zoom)}px rgba(20,20,19,0.35)`,
                      }}
                    />
                  )}
                </div>
              );
            })}

            {/* Interactive world-space elements layer */}
            {interactiveElements.map(({ el, ownerIdx, left, top }) => {
              const isSelected = el.id === selectedElementId;
              const isEditing = el.id === editingTextId;
              const isDropTarget = el.type === 'image' && dropTargetId === el.id;

              return (
                <div
                  key={el.id}
                  onPointerDown={(e) => beginMove(e, el, ownerIdx)}
                  onDoubleClick={(e) => {
                    if (el.type === 'text') {
                      e.stopPropagation();
                      setEditingTextId(el.id);
                    }
                  }}
                  onDragOver={
                    el.type === 'image'
                      ? (e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          if (dropTargetId !== el.id) setDropTargetId(el.id);
                        }
                      : undefined
                  }
                  onDragLeave={
                    el.type === 'image'
                      ? (e) => {
                          e.stopPropagation();
                          if (dropTargetId === el.id) setDropTargetId(null);
                        }
                      : undefined
                  }
                  onDrop={
                    el.type === 'image'
                      ? (e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setDropTargetId(null);
                          const file = e.dataTransfer.files?.[0];
                          if (file && file.type.startsWith('image/')) {
                            onSelectElement(el.id, ownerIdx);
                            onReplaceImageFile?.(el.id, file);
                          }
                        }
                      : undefined
                  }
                  className={`absolute group ${
                    isEditing ? 'cursor-text' : 'cursor-move'
                  }`}
                  style={{
                    left: `${left}px`,
                    top: `${top}px`,
                    width: `${el.width}px`,
                    height: `${el.height}px`,
                    opacity: el.opacity,
                    zIndex: el.zIndex + 5,
                    transform: el.rotation ? `rotate(${el.rotation}deg)` : undefined,
                    transformOrigin: 'center center',
                  }}
                >
                  <SlideElementRenderer
                    element={el}
                    isEditing={isEditing}
                    onTextChange={(val) =>
                      onUpdateElement(el.id, { content: val }, { skipHistory: true })
                    }
                    onTextBlur={() => {
                      setEditingTextId(null);
                      onCommitHistory();
                    }}
                  />

                  {/* Drag & drop replace feedback */}
                  {isDropTarget && (
                    <div
                      className="absolute inset-0 pointer-events-none flex items-center justify-center bg-[#141413]/45"
                      style={{
                        outline: `${Math.max(3, 4 / zoom)}px dashed #FAF9F6`,
                        outlineOffset: `${-Math.max(6, 8 / zoom)}px`,
                      }}
                    >
                      <span
                        className="bg-[#141413] text-[#FAF9F6] font-medium px-4 py-2 tracking-wide whitespace-nowrap"
                        style={{ fontSize: `${Math.min(34, Math.max(20, 12 / zoom))}px` }}
                      >
                        Soltar para reemplazar
                      </span>
                    </div>
                  )}

                  {/* Subtle hover outline */}
                  {!isSelected && !isDropTarget && (
                    <div
                      className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{
                        outline: `${outlineWidth}px solid rgba(200,75,49,0.45)`,
                      }}
                    />
                  )}
                </div>
              );
            })}

            {/* Cut seam guides drawn on top in continuous mode */}
            {viewMode === 'continuous' &&
              project.slides.slice(1).map((slide, idx) => (
                <div
                  key={`seam_${slide.id}`}
                  className="absolute top-0 bottom-0 pointer-events-none z-40"
                  style={{
                    left: `${(idx + 1) * slideWidth}px`,
                    borderLeft: `${Math.max(1.5, 2 / zoom)}px dashed rgba(200,75,49,0.68)`,
                  }}
                />
              ))}

            {/* Alignment snap guides during drag */}
            {snapLines.map((line, idx) =>
              line.orientation === 'v' ? (
                <div
                  key={`snap_v_${idx}`}
                  className="absolute top-0 bottom-0 pointer-events-none z-50 bg-[#C84B31]"
                  style={{
                    left: `${line.position}px`,
                    width: `${Math.max(1.5, 1.5 / zoom)}px`,
                  }}
                />
              ) : (
                <div
                  key={`snap_h_${idx}`}
                  className="absolute left-0 right-0 pointer-events-none z-50 bg-[#C84B31]"
                  style={{
                    top: `${line.position}px`,
                    height: `${Math.max(1.5, 1.5 / zoom)}px`,
                  }}
                />
              )
            )}

            {/* Selection bounding box + resize handles rendered above seams so always reachable */}
            {selectedEntry && editingTextId !== selectedEntry.el.id && (
              <div
                className="absolute pointer-events-none z-50"
                style={{
                  left: `${selectedEntry.left}px`,
                  top: `${selectedEntry.top}px`,
                  width: `${selectedEntry.el.width}px`,
                  height: `${selectedEntry.el.height}px`,
                  transform: selectedEntry.el.rotation
                    ? `rotate(${selectedEntry.el.rotation}deg)`
                    : undefined,
                  transformOrigin: 'center center',
                  outline: `${outlineWidth}px solid #C84B31`,
                }}
              >
                {selectedEntry.el.type === 'image' && (
                  <button
                    type="button"
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      onUpdateElement(selectedEntry.el.id, {
                        objectFit:
                          selectedEntry.el.type === 'image' &&
                          selectedEntry.el.objectFit === 'cover'
                            ? 'contain'
                            : 'cover',
                      });
                    }}
                    title="Alternar entre llenar y encajar imagen en el marco"
                    className="absolute left-1/2 -translate-x-1/2 pointer-events-auto bg-[#141413] text-[#FAF9F6] hover:bg-[#C84B31] transition-colors font-medium whitespace-nowrap cursor-pointer shadow-md"
                    style={{
                      top: `${-Math.max(46, 36 / zoom)}px`,
                      padding: `${Math.max(6, 5 / zoom)}px ${Math.max(14, 11 / zoom)}px`,
                      fontSize: `${Math.min(28, Math.max(16, 11 / zoom))}px`,
                    }}
                  >
                    {selectedEntry.el.objectFit === 'cover'
                      ? 'Encajar al marco'
                      : 'Llenar el marco'}
                  </button>
                )}

                {(['nw', 'ne', 'sw', 'se', 'e', 'w'] as ResizeHandle[]).map((handle) => {
                  const posStyle: React.CSSProperties = {
                    width: `${handleSize}px`,
                    height: `${handleSize}px`,
                    backgroundColor: '#FFFFFF',
                    border: `${Math.max(1.5, 2 / zoom)}px solid #C84B31`,
                    position: 'absolute',
                    pointerEvents: 'auto',
                  };
                  if (handle === 'nw') {
                    posStyle.top = -handleSize / 2;
                    posStyle.left = -handleSize / 2;
                    posStyle.cursor = 'nwse-resize';
                  } else if (handle === 'ne') {
                    posStyle.top = -handleSize / 2;
                    posStyle.right = -handleSize / 2;
                    posStyle.cursor = 'nesw-resize';
                  } else if (handle === 'sw') {
                    posStyle.bottom = -handleSize / 2;
                    posStyle.left = -handleSize / 2;
                    posStyle.cursor = 'nesw-resize';
                  } else if (handle === 'se') {
                    posStyle.bottom = -handleSize / 2;
                    posStyle.right = -handleSize / 2;
                    posStyle.cursor = 'nwse-resize';
                  } else if (handle === 'e') {
                    posStyle.top = '50%';
                    posStyle.marginTop = -handleSize / 2;
                    posStyle.right = -handleSize / 2;
                    posStyle.cursor = 'ew-resize';
                  } else if (handle === 'w') {
                    posStyle.top = '50%';
                    posStyle.marginTop = -handleSize / 2;
                    posStyle.left = -handleSize / 2;
                    posStyle.cursor = 'ew-resize';
                  }

                  return (
                    <div
                      key={handle}
                      style={posStyle}
                      onPointerDown={(e) =>
                        beginResize(e, selectedEntry.el, selectedEntry.ownerIdx, handle)
                      }
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
