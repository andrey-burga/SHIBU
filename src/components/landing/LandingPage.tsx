import { useMemo } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SHIBUI_TEMPLATES } from '../../data/templates';
import type { CarouselProject, TemplateDefinition } from '../../types/shibui';
import { LandingHeader } from './LandingHeader';
import { SlideMiniPreview } from './SlideMiniPreview';

interface LandingPageProps {
  onOpenStudio: () => void;
  onSelectTemplate: (template: TemplateDefinition) => void;
  onOpenPro: () => void;
  hasSavedDraft: boolean;
  onResumeDraft: () => void;
  userName?: string | null;
}

const ESSENCES = [
  {
    index: '01',
    title: 'Simplicidad',
    description:
      'Interfaz silenciosa y retícula suiza para que el espacio, la luz y la tipografía respiren sin herramientas innecesarias.',
  },
  {
    index: '02',
    title: 'Creatividad',
    description:
      'Lienzo manipulable en tiempo real con serifas editoriales, fotografía propia, formas geométricas y etiquetas limpias.',
  },
  {
    index: '03',
    title: 'Narrativa visual',
    description:
      'Vista panorámica continua que permite cruzar titulares e imágenes entre diapositivas con corte exacto al exportar en ZIP.',
  },
];

export function LandingPage({
  onOpenStudio,
  onSelectTemplate,
  onOpenPro,
  hasSavedDraft,
  onResumeDraft,
  userName,
}: LandingPageProps) {
  // Memoize sample template instances so previews are crisp and stable
  const previewProjects = useMemo(() => {
    const map: Record<string, CarouselProject> = {};
    for (const tpl of SHIBUI_TEMPLATES) {
      map[tpl.id] = tpl.createProject();
    }
    return map;
  }, []);

  const heroProject = previewProjects['galeria-continua'];

  return (
    <div id="top" className="min-h-screen bg-[#F6F4F0] text-[#141413] flex flex-col">
      <LandingHeader
        onOpenStudio={onOpenStudio}
        onOpenPro={onOpenPro}
        userName={userName}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-[1280px] mx-auto px-6 md:px-10 pt-14 pb-20 md:pt-20 md:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs text-[#6E6D6A] tracking-[0.06em] mb-6">
                Visual Storytelling Studio · Carruseles editoriales
              </p>

              <h1
                className="font-editorial text-[42px] sm:text-[52px] xl:text-[62px] font-medium leading-[1.03] tracking-[-0.025em] text-[#141413] mb-7"
                style={{ textWrap: 'balance' }}
              >
                No diseñes diapositivas. Cuenta historias que merezcan ser deslizadas.
              </h1>

              <p className="text-[16px] md:text-[17px] leading-[1.65] text-[#6E6D6A] max-w-[52ch] mb-10">
                Un estudio minimalista de estética contemporánea para componer secuencias panorámicas en 4:5 y 9:16 y exportarlas listas para publicar en alta resolución.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenStudio}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#111111] text-[#FAF9F6] text-sm font-medium hover:bg-[#2A2927] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Crear carrusel gratis</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </button>

                <a
                  href="#plantillas"
                  className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#D4D0C8] bg-transparent text-[#141413] text-sm font-medium hover:border-[#141413] transition-colors whitespace-nowrap"
                >
                  Explorar plantillas
                </a>
              </div>

              {hasSavedDraft && (
                <div className="mt-7 pt-6 border-t border-[#E5E2DC] flex items-center gap-3 text-sm text-[#6E6D6A]">
                  <span>Tienes un borrador guardado localmente.</span>
                  <button
                    type="button"
                    onClick={onResumeDraft}
                    className="text-[#141413] font-medium underline underline-offset-4 hover:text-[#C84B31] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Continuar editando
                  </button>
                </div>
              )}
            </div>

            {/* Right visual showcase: live continuous 2-slide spread */}
            <div className="lg:col-span-6 flex items-center">
              <div className="w-full bg-[#ECE8E0] border border-[#E5E2DC] p-6 sm:p-8 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs text-[#6E6D6A] mb-5">
                  <span>Vista continua · 4:5</span>
                  <span className="tabular-nums font-mono">1080 × 1350 px</span>
                </div>

                {/* Live continuous pair of slides with delicate seam */}
                <button
                  type="button"
                  onClick={() => onSelectTemplate(SHIBUI_TEMPLATES[2])}
                  className="group relative flex items-center justify-center w-full cursor-pointer overflow-hidden"
                  aria-label="Abrir plantilla Galería Continua en el estudio"
                >
                  <div className="flex items-stretch transition-transform duration-300 ease-out group-hover:scale-[1.015]">
                    <div className="shadow-[0_12px_32px_rgba(20,20,19,0.08)]">
                      <SlideMiniPreview project={heroProject} slideIndex={0} width={220} />
                    </div>
                    <div className="relative border-l border-dashed border-[#C84B31]/60 shadow-[0_12px_32px_rgba(20,20,19,0.08)]">
                      <SlideMiniPreview project={heroProject} slideIndex={1} width={220} />
                    </div>
                  </div>
                </button>

                <div className="mt-5 pt-4 border-t border-[#DCD7CD] flex items-center justify-between text-xs text-[#6E6D6A]">
                  <span>Galería Continua · Corte exacto al exportar</span>
                  <button
                    type="button"
                    onClick={() => onSelectTemplate(SHIBUI_TEMPLATES[2])}
                    className="inline-flex items-center gap-1 text-[#141413] font-medium hover:text-[#C84B31] transition-colors cursor-pointer"
                  >
                    <span>Probar en estudio</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Quiet factual capabilities strip below hero */}
          <div className="mt-16 pt-8 border-t border-[#E5E2DC] grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
            <div>
              <p className="text-[#141413] font-medium tabular-nums">4:5 y 9:16</p>
              <p className="text-xs text-[#6E6D6A] mt-1">Formatos reales de Instagram</p>
            </div>
            <div>
              <p className="text-[#141413] font-medium">Vista panorámica</p>
              <p className="text-xs text-[#6E6D6A] mt-1">Continuidad entre diapositivas</p>
            </div>
            <div>
              <p className="text-[#141413] font-medium">Exportación ZIP</p>
              <p className="text-xs text-[#6E6D6A] mt-1">PNGs de alta resolución</p>
            </div>
            <div>
              <p className="text-[#141413] font-medium">Modo Invitado Free</p>
              <p className="text-xs text-[#6E6D6A] mt-1">Sin registro · Guardado local</p>
            </div>
          </div>
        </section>

        {/* Three Essences */}
        <section id="esencias" className="border-t border-[#E5E2DC] bg-[#FAF9F6]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28">
            <div className="max-w-xl mb-14">
              <p className="text-xs text-[#6E6D6A] mb-3">Filosofía de diseño</p>
              <h2
                className="font-editorial text-3xl md:text-[42px] font-medium leading-[1.1] tracking-[-0.02em] text-[#141413]"
                style={{ textWrap: 'balance' }}
              >
                Tres principios para escribir con imagen y silencio.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 pt-8 border-t border-[#E5E2DC]">
              {ESSENCES.map((item) => (
                <article key={item.index} className="flex flex-col">
                  <span className="font-mono text-xs text-[#C84B31] tabular-nums mb-4">
                    {item.index}.
                  </span>
                  <h3 className="font-editorial text-2xl md:text-[26px] font-medium text-[#141413] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[1.68] text-[#6E6D6A]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Template Gallery */}
        <section id="plantillas" className="border-t border-[#E5E2DC] bg-[#F6F4F0]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-xl">
                <p className="text-xs text-[#6E6D6A] mb-3">Colección editorial</p>
                <h2
                  className="font-editorial text-3xl md:text-[42px] font-medium leading-[1.1] tracking-[-0.02em] text-[#141413]"
                  style={{ textWrap: 'balance' }}
                >
                  Plantillas listas para abrir en el estudio.
                </h2>
              </div>
              <button
                type="button"
                onClick={onOpenStudio}
                className="text-sm font-medium text-[#141413] hover:text-[#C84B31] transition-colors inline-flex items-center gap-1.5 cursor-pointer self-start md:self-auto whitespace-nowrap"
              >
                <span>Empezar desde cero</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
              {SHIBUI_TEMPLATES.map((template) => {
                const preview = previewProjects[template.id];
                const isStory = template.format === '9:16';
                const cardWidth = isStory ? 148 : 196;

                return (
                  <button
                    key={template.id}
                    type="button"
                    onClick={() => onSelectTemplate(template)}
                    className="group text-left bg-[#FFFFFF] border border-[#E5E2DC] hover:border-[#141413] transition-colors flex flex-col cursor-pointer overflow-hidden"
                  >
                    <div className="bg-[#ECE8E0]/65 px-6 py-8 md:py-10 flex items-center justify-center gap-3 overflow-hidden border-b border-[#E5E2DC] min-h-[300px]">
                      {template.id === 'galeria-continua' ? (
                        <div className="flex items-stretch transition-transform duration-300 ease-out group-hover:-translate-y-1">
                          <div className="shadow-sm">
                            <SlideMiniPreview project={preview} slideIndex={0} width={cardWidth} />
                          </div>
                          <div className="border-l border-dashed border-[#C84B31]/60 shadow-sm">
                            <SlideMiniPreview project={preview} slideIndex={1} width={cardWidth} />
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-3 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                          <div className="shadow-sm">
                            <SlideMiniPreview project={preview} slideIndex={0} width={cardWidth} />
                          </div>
                          <div className="shadow-sm hidden sm:block">
                            <SlideMiniPreview project={preview} slideIndex={1} width={cardWidth} />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="p-6 md:p-7 flex flex-col flex-1 justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#6E6D6A] mb-2">
                          <span>{template.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{template.format}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{template.slideCount} diapositivas</span>
                        </div>
                        <h3 className="font-editorial text-2xl font-medium text-[#141413] mb-2">
                          {template.name}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#6E6D6A]">
                          {template.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#E5E2DC] flex items-center justify-between text-xs font-medium text-[#141413]">
                        <span>Abrir en el estudio</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                          strokeWidth={1.6}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Closing quiet invitation */}
        <section className="border-t border-[#E5E2DC] bg-[#141413] text-[#FAF9F6]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-24 flex flex-col md:flex-row md:items-end justify-between gap-10">
            <div className="max-w-xl">
              <p className="text-xs text-[#A5A29B] mb-4">Sin barreras de entrada</p>
              <h2
                className="font-editorial text-3xl md:text-[44px] font-medium leading-[1.08] tracking-[-0.02em]"
                style={{ textWrap: 'balance' }}
              >
                Abre el lienzo y empieza a componer en segundos.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenStudio}
                className="px-6 py-3.5 bg-[#FAF9F6] text-[#141413] text-sm font-medium hover:bg-[#ECE8E0] transition-colors cursor-pointer whitespace-nowrap"
              >
                Abrir Estudio gratis
              </button>
              <button
                type="button"
                onClick={onOpenPro}
                className="px-6 py-3.5 border border-[#4A4843] text-[#FAF9F6] text-sm font-medium hover:border-[#FAF9F6] transition-colors cursor-pointer whitespace-nowrap"
              >
                Conocer SHIBUI Pro
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#FAF9F6] border-t border-[#E5E2DC]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E6D6A]">
          <p className="font-medium text-[#141413]">SHIBUI — Visual Storytelling Studio</p>
          <p>Modo Invitado (Free) · Guardado automático en este navegador</p>
        </div>
      </footer>
    </div>
  );
}
