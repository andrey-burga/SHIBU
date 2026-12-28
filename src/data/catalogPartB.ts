import type { CarouselProject, TemplateDefinition } from '../types/shibui';
import { createId } from '../utils/id';
import {
  IMG_ARCH,
  IMG_BOTANICAL,
  IMG_CERAMICS,
  IMG_DESK,
  IMG_GALLERY,
  IMG_MONOLITH,
  doodle,
  img,
  shape,
  sticker,
  tape,
  txt,
} from './catalogHelpers';

/* ──────────────────────────────────────────────────────────────────────────
 * 9. MOODBOARD — Tablero Continuo (4:5 · FREE · PANORÁMICA REAL)
 * ────────────────────────────────────────────────────────────────────────── */
function createTableroContinuo(): CarouselProject {
  const [s1, s2, s3, s4] = [createId('s'), createId('s'), createId('s'), createId('s')];
  return {
    id: createId('proj'),
    title: 'Tablero Continuo',
    format: '4:5',
    templateId: 'tablero-continuo',
    updatedAt: new Date().toISOString(),
    slides: [
      {
        id: s1,
        label: 'Moodboard I',
        backgroundColor: '#EFECE6',
        paperTexture: true,
        elements: [
          sticker(s1, 'index-rule', 'Moodboard panorámico', 78, 68, 924, 38, {
            sublabel: 'I — IV',
            color: '#6E6D6A',
            fontSize: 20,
          }),
          // Panoramic continuous image crossing from Slide 1 into Slide 2
          img(s1, IMG_GALLERY, 'Galería continua de arcos y piedra', 84, 372, 1992, 660, {
            zIndex: 2,
            shadow: 'soft',
          }),
          tape(s1, 980, 346, 200, 48, -3, 'rgba(255,255,255,0.52)', 9),
          // Oversized italic headline bridging the cut seam
          txt(s1, 'Atmósfera continua', 84, 152, 1580, 160, {
            fontFamily: 'Instrument Serif',
            fontSize: 126,
            fontStyle: 'italic',
            lineHeight: 0.96,
            letterSpacing: -1.6,
            zIndex: 6,
          }),
          shape(s1, 'circle', 84, 1084, 72, 72, { fill: '#141413', zIndex: 4 }),
          shape(s1, 'circle', 172, 1084, 72, 72, { fill: '#8C6D53', zIndex: 4 }),
          shape(s1, 'circle', 260, 1084, 72, 72, { fill: '#C84B31', zIndex: 4 }),
          shape(s1, 'circle', 348, 1084, 72, 72, { fill: '#DFD9CE', stroke: '#C9C2B6', strokeWidth: 1.5, zIndex: 4 }),
          txt(s1, 'paleta de referencia', 84, 1172, 420, 56, {
            fontFamily: 'Caveat',
            fontSize: 44,
            color: '#6E6D6A',
          }),
          sticker(s1, 'swipe-arrow', 'Deslizar', 782, 1236, 214, 44, {
            color: '#141413',
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 21,
          }),
        ],
      },
      {
        id: s2,
        label: 'Moodboard II',
        backgroundColor: '#EFECE6',
        paperTexture: true,
        elements: [
          sticker(s2, 'page-num', '02 / 04', 822, 68, 174, 38, { color: '#6E6D6A', fontSize: 20 }),
          doodle(s2, 'doodle-star', 780, 160, 74, 74, '#C84B31', 12),
          txt(s2, 'piedra, lino y silencio', 120, 1082, 540, 64, {
            fontFamily: 'Caveat',
            fontSize: 50,
            color: '#C84B31',
          }),
          txt(s2, 'La fotografía cruza el borde exacto entre diapositivas al exportar el ZIP.', 120, 1160, 780, 80, {
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 25,
            color: '#52504C',
            lineHeight: 1.45,
          }),
        ],
      },
      {
        id: s3,
        label: 'Texturas I',
        backgroundColor: '#E8E3D9',
        paperTexture: true,
        elements: [
          img(s3, IMG_CERAMICS, 'Cerámica', 84, 130, 480, 620, {
            rotation: -2,
            frameStyle: 'print',
            shadow: 'soft',
            zIndex: 3,
          }),
          tape(s3, 214, 106, 184, 44, 6, 'rgba(255,255,255,0.52)', 9),
          // Cross-slide bridge photo into Slide 4
          img(s3, IMG_BOTANICAL, 'Hoja de olivo', 700, 460, 640, 640, {
            rotation: 1.5,
            frameStyle: 'print',
            shadow: 'soft',
            zIndex: 4,
          }),
          txt(s3, 'Notas de\ndirección.', 84, 830, 520, 210, {
            fontFamily: 'Instrument Serif',
            fontSize: 92,
            lineHeight: 0.96,
            zIndex: 5,
          }),
          txt(s3, 'orgánico + sereno', 92, 1078, 440, 62, {
            fontFamily: 'Caveat',
            fontSize: 48,
            color: '#8C6D53',
            rotation: -3,
          }),
          sticker(s3, 'page-num', '03 / 04', 84, 1242, 174, 40, { color: '#6E6D6A', fontSize: 20 }),
        ],
      },
      {
        id: s4,
        label: 'Texturas II',
        backgroundColor: '#E8E3D9',
        paperTexture: true,
        elements: [
          img(s4, IMG_MONOLITH, 'Piedra', 400, 120, 580, 520, {
            rotation: -1.5,
            grayscale: true,
            frameStyle: 'print',
            shadow: 'soft',
            zIndex: 2,
          }),
          tape(s4, 595, 96, 180, 44, -8, 'rgba(232,223,205,0.6)', 8),
          doodle(s4, 'doodle-arrow', 380, 740, 146, 86, '#141413', 20),
          txt(s4, 'Lista para tu próxima\nproducción.', 380, 860, 616, 190, {
            fontFamily: 'Playfair Display',
            fontSize: 64,
            lineHeight: 1.06,
            textAlign: 'right',
            zIndex: 5,
          }),
          sticker(s4, 'stamp', 'MOODBOARD', 730, 1110, 266, 56, {
            sublabel: '2026',
            color: '#141413',
            borderColor: '#141413',
            fontSize: 18,
          }),
          sticker(s4, 'page-num', '04 / 04', 84, 1242, 174, 40, { color: '#6E6D6A', fontSize: 20 }),
        ],
      },
    ],
  };
}

/* ──────────────────────────────────────────────────────────────────────────
 * 10. MOODBOARD — Estudio de Luz (4:5 · PRO · PANORÁMICA REAL)
 * ────────────────────────────────────────────────────────────────────────── */
function createEstudioDeLuz(): CarouselProject {
  const [s1, s2, s3, s4] = [createId('s'), createId('s'), createId('s'), createId('s')];
  return {
    id: createId('proj'),
    title: 'Estudio de Luz',
    format: '4:5',
    templateId: 'estudio-de-luz',
    updatedAt: new Date().toISOString(),
    slides: [
      {
        id: s1,
        label: 'Panorama I',
        backgroundColor: '#FAF9F6',
        elements: [
          txt(s1, 'ESTUDIO DE LUZ & MATERIA', 84, 72, 720, 36, {
            fontFamily: 'IBM Plex Mono',
            fontSize: 19,
            letterSpacing: 1.8,
            color: '#6E6D6A',
          }),
          img(s1, IMG_ARCH, 'Luz diagonal', 84, 150, 560, 840, { zIndex: 2 }),
          shape(s1, 'line-h', 84, 1068, 1992, 2, { fill: '#141413', strokeWidth: 2, zIndex: 3 }),
          img(s1, IMG_GALLERY, 'Panorama central', 690, 270, 1380, 620, { zIndex: 3, shadow: 'soft' }),
          txt(s1, 'Secuencia visual · 01', 84, 1110, 540, 56, {
            fontFamily: 'Cormorant Garamond',
            fontSize: 44,
            fontStyle: 'italic',
          }),
          sticker(s1, 'page-num', '01 / 04', 84, 1236, 174, 40, { color: '#6E6D6A', fontSize: 20 }),
        ],
      },
      {
        id: s2,
        label: 'Panorama II',
        backgroundColor: '#FAF9F6',
        elements: [
          txt(s2, 'Tonos cálidos\ny piedra natural.', 240, 96, 756, 140, {
            fontFamily: 'Cormorant Garamond',
            fontSize: 64,
            fontStyle: 'italic',
            textAlign: 'right',
            lineHeight: 0.98,
          }),
          shape(s2, 'rect', 220, 1118, 120, 26, { fill: '#FAF9F6', stroke: '#D4D0C8', strokeWidth: 1.5, zIndex: 3 }),
          shape(s2, 'rect', 356, 1118, 120, 26, { fill: '#E8E3D9', zIndex: 3 }),
          shape(s2, 'rect', 492, 1118, 120, 26, { fill: '#8C6D53', zIndex: 3 }),
          shape(s2, 'rect', 628, 1118, 120, 26, { fill: '#35403B', zIndex: 3 }),
          shape(s2, 'rect', 764, 1118, 120, 26, { fill: '#141413', zIndex: 3 }),
          txt(s2, 'referencia cromática', 220, 1168, 664, 54, {
            fontFamily: 'Caveat',
            fontSize: 44,
            textAlign: 'right',
            color: '#6E6D6A',
          }),
        ],
      },
      {
        id: s3,
        label: 'Objeto',
        backgroundColor: '#EFECE6',
        paperTexture: true,
        elements: [
          img(s3, IMG_CERAMICS, 'Cerámica', 84, 120, 760, 880, { zIndex: 2, shadow: 'soft' }),
          tape(s3, 350, 94, 210, 46, -4, 'rgba(255,255,255,0.52)', 9),
          txt(s3, 'calma\n& forma', 720, 740, 290, 150, {
            fontFamily: 'Caveat',
            fontSize: 64,
            color: '#C84B31',
            rotation: -4,
            lineHeight: 0.94,
            zIndex: 6,
          }),
          txt(s3, 'La materia revela la luz mejor que cualquier adorno.', 84, 1068, 860, 88, {
            fontFamily: 'Cormorant Garamond',
            fontSize: 46,
            fontStyle: 'italic',
          }),
          sticker(s3, 'page-num', '03 / 04', 84, 1236, 174, 40, { color: '#6E6D6A', fontSize: 20 }),
        ],
      },
      {
        id: s4,
        label: 'Resumen',
        backgroundColor: '#232220',
        elements: [
          img(s4, IMG_DESK, 'Mesa de estudio', 84, 160, 420, 560, { zIndex: 2, shadow: 'deep' }),
          img(s4, IMG_BOTANICAL, 'Olivo', 540, 290, 456, 560, { zIndex: 3, shadow: 'deep', grayscale: true }),
          txt(s4, 'Moodboard listo\npara ejecutar.', 84, 930, 912, 180, {
            fontFamily: 'Cormorant Garamond',
            fontSize: 84,
            fontStyle: 'italic',
            color: '#FAF9F6',
            lineHeight: 1.0,
          }),
          sticker(s4, 'page-num', '04 / 04', 84, 1236, 174, 40, { color: '#C7C3BA', fontSize: 20 }),
        ],
      },
    ],
  };
}

/* ──────────────────────────────────────────────────────────────────────────
 * 11. EDITORIAL — Revista Suiza (4:5 · FREE)
 * ────────────────────────────────────────────────────────────────────────── */
function createRevistaSuiza(): CarouselProject {
  const [s1, s2, s3, s4] = [createId('s'), createId('s'), createId('s'), createId('s')];
  return {
    id: createId('proj'),
    title: 'Revista Suiza',
    format: '4:5',
    templateId: 'revista-suiza',
    updatedAt: new Date().toISOString(),
    slides: [
      {
        id: s1,
        label: 'Portada',
        backgroundColor: '#FAF9F6',
        paperTexture: true,
        elements: [
          sticker(s1, 'index-rule', 'Edición · N.º 01', 84, 72, 912, 42, {
            sublabel: '2026',
            color: '#6E6D6A',
            fontSize: 21,
            fontFamily: 'Plus Jakarta Sans',
          }),
          shape(s1, 'line-h', 84, 130, 912, 2, { fill: '#141413', strokeWidth: 2, zIndex: 2 }),
          txt(s1, 'El silencio\ncomo forma\nde diseño.', 84, 210, 912, 360, {
            fontFamily: 'Playfair Display',
            fontSize: 112,
            fontWeight: 500,
            lineHeight: 0.98,
            letterSpacing: -2.2,
          }),
          shape(s1, 'rect', 84, 608, 72, 6, { fill: '#C84B31', zIndex: 3 }),
          txt(s1, 'No se trata de quitar hasta dejar vacío,\nsino de sostener únicamente lo esencial.', 84, 650, 780, 110, {
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 30,
            color: '#4A4946',
            lineHeight: 1.48,
          }),
          img(s1, IMG_ARCH, 'Arquitectura editorial', 84, 822, 912, 392, { zIndex: 2 }),
          sticker(s1, 'page-num', '01 / 04', 84, 1246, 174, 40, { color: '#6E6D6A', fontSize: 21 }),
          sticker(s1, 'swipe-arrow', 'Leer', 810, 1244, 186, 42, {
            color: '#141413',
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 21,
          }),
        ],
      },
      {
        id: s2,
        label: 'Cita',
        backgroundColor: '#141413',
        elements: [
          sticker(s2, 'index-rule', '01 · Tesis', 84, 72, 912, 42, {
            sublabel: 'SHIBUI',
            color: '#A5A29B',
            fontSize: 21,
          }),
          shape(s2, 'line-h', 84, 130, 912, 2, { fill: '#3A3835', strokeWidth: 2, zIndex: 2 }),
          txt(s2, '«La verdadera\nclaridad no grita;\npermanece.»', 84, 340, 912, 360, {
            fontFamily: 'Playfair Display',
            fontSize: 94,
            fontStyle: 'italic',
            color: '#FAF9F6',
            lineHeight: 1.08,
            letterSpacing: -1.5,
          }),
          txt(s2, 'Cuando cada elemento responde a una intención narrativa, la lectura fluye sin fricción.', 84, 790, 780, 160, {
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 32,
            color: '#C7C3BA',
            lineHeight: 1.56,
          }),
          sticker(s2, 'page-num', '02 / 04', 84, 1246, 174, 40, { color: '#A5A29B', fontSize: 21 }),
        ],
      },
      {
        id: s3,
        label: 'Capítulo',
        backgroundColor: '#F6F4F0',
        elements: [
          txt(s3, '02', 80, 86, 260, 170, {
            fontFamily: 'Instrument Serif',
            fontSize: 170,
            fontStyle: 'italic',
            color: '#C84B31',
            lineHeight: 0.9,
          }),
          txt(s3, 'Jerarquía\ny pausa.', 84, 286, 620, 190, {
            fontFamily: 'Playfair Display',
            fontSize: 84,
            fontWeight: 500,
            lineHeight: 1.0,
            letterSpacing: -1.6,
          }),
          shape(s3, 'line-h', 84, 514, 912, 2, { fill: '#D4D0C8', strokeWidth: 2, zIndex: 2 }),
          txt(s3, 'Una sola idea por diapositiva.\nMárgenes amplios que respiran.\nTipografía con contraste deliberado.', 84, 568, 820, 210, {
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 33,
            color: '#2E2D2B',
            lineHeight: 1.62,
          }),
          img(s3, IMG_MONOLITH, 'Fachada suiza', 420, 822, 576, 392, { zIndex: 2 }),
          txt(s3, 'Fig. 01\nRetícula suiza\n4:5 Editorial', 84, 1084, 280, 120, {
            fontFamily: 'IBM Plex Mono',
            fontSize: 21,
            color: '#6E6D6A',
            lineHeight: 1.6,
          }),
          sticker(s3, 'page-num', '03 / 04', 84, 1246, 174, 40, { color: '#6E6D6A', fontSize: 21 }),
        ],
      },
      {
        id: s4,
        label: 'Cierre',
        backgroundColor: '#FAF9F6',
        paperTexture: true,
        elements: [
          sticker(s4, 'stamp', 'SHIBUI', 84, 92, 196, 58, {
            sublabel: 'STUDIO',
            color: '#141413',
            borderColor: '#141413',
            fontSize: 19,
          }),
          shape(s4, 'line-h', 84, 420, 912, 2, { fill: '#E5E2DC', strokeWidth: 2, zIndex: 2 }),
          txt(s4, 'Cuenta historias\nque merezcan\nser deslizadas.', 84, 480, 912, 340, {
            fontFamily: 'Playfair Display',
            fontSize: 96,
            fontWeight: 500,
            lineHeight: 1.02,
            letterSpacing: -2,
          }),
          sticker(s4, 'badge', '@shibui.studio', 84, 960, 290, 64, {
            color: '#FAF9F6',
            backgroundColor: '#141413',
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 23,
          }),
          sticker(s4, 'page-num', '04 / 04', 84, 1246, 174, 40, { color: '#6E6D6A', fontSize: 21 }),
        ],
      },
    ],
  };
}

/* ──────────────────────────────────────────────────────────────────────────
 * 12. EDITORIAL — Monografía Silenciosa (9:16 · PRO)
 * ────────────────────────────────────────────────────────────────────────── */
function createMonografiaSilenciosa(): CarouselProject {
  const [s1, s2, s3, s4] = [createId('s'), createId('s'), createId('s'), createId('s')];
  return {
    id: createId('proj'),
    title: 'Monografía Silenciosa',
    format: '9:16',
    templateId: 'monografia-silenciosa',
    updatedAt: new Date().toISOString(),
    slides: [
      {
        id: s1,
        label: 'Portada',
        backgroundColor: '#FAF9F6',
        paperTexture: true,
        elements: [
          sticker(s1, 'index-rule', 'Monografía · 01', 84, 210, 912, 42, {
            sublabel: '9:16',
            color: '#6E6D6A',
            fontSize: 22,
          }),
          shape(s1, 'line-h', 84, 272, 912, 2, { fill: '#141413', strokeWidth: 2, zIndex: 2 }),
          txt(s1, 'Escribir con\nimagen y\nsilencio.', 84, 340, 912, 390, {
            fontFamily: 'Instrument Serif',
            fontSize: 136,
            fontStyle: 'italic',
            lineHeight: 0.94,
            letterSpacing: -1.6,
          }),
          img(s1, IMG_DESK, 'Estudio editorial', 84, 830, 912, 760, { zIndex: 2 }),
          sticker(s1, 'swipe-arrow', 'Leer ensayo', 730, 1650, 266, 48, {
            color: '#141413',
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 23,
          }),
        ],
      },
      {
        id: s2,
        label: 'Ensayo I',
        backgroundColor: '#FFFFFF',
        elements: [
          txt(s2, 'I.', 84, 260, 200, 160, {
            fontFamily: 'Instrument Serif',
            fontSize: 160,
            fontStyle: 'italic',
            color: '#C84B31',
          }),
          txt(s2, 'El espacio vacío\nno es ausencia;\nes ritmo.', 84, 480, 900, 320, {
            fontFamily: 'Playfair Display',
            fontSize: 88,
            lineHeight: 1.04,
            letterSpacing: -1.8,
          }),
          shape(s2, 'line-h', 84, 880, 140, 3, { fill: '#141413', strokeWidth: 3, zIndex: 2 }),
          txt(s2, 'En una época saturada de estímulos, elegir qué dejar fuera es el gesto más radical de dirección de arte.', 84, 940, 820, 240, {
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 34,
            color: '#4A4946',
            lineHeight: 1.6,
          }),
          sticker(s2, 'page-num', '02 / 04', 84, 1650, 180, 44, { color: '#6E6D6A', fontSize: 22 }),
        ],
      },
      {
        id: s3,
        label: 'Lámina',
        backgroundColor: '#EFECE6',
        elements: [
          img(s3, IMG_BOTANICAL, 'Lámina botánica', 0, 220, 1080, 1040, { zIndex: 2 }),
          txt(s3, 'Lámina 03 · Luz de tarde sobre cal.', 84, 1330, 912, 80, {
            fontFamily: 'Cormorant Garamond',
            fontSize: 48,
            fontStyle: 'italic',
            color: '#141413',
          }),
          sticker(s3, 'page-num', '03 / 04', 84, 1650, 180, 44, { color: '#6E6D6A', fontSize: 22 }),
        ],
      },
      {
        id: s4,
        label: 'Epílogo',
        backgroundColor: '#141413',
        elements: [
          txt(s4, 'FIN DE\nEDICIÓN', 120, 560, 840, 280, {
            fontFamily: 'Playfair Display',
            fontSize: 120,
            color: '#FAF9F6',
            textAlign: 'center',
            lineHeight: 0.96,
            letterSpacing: -2,
          }),
          shape(s4, 'line-h', 460, 900, 160, 3, { fill: '#C84B31', strokeWidth: 3, zIndex: 2 }),
          txt(s4, 'Guarda este ensayo para tu próximo proyecto.', 140, 960, 800, 100, {
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 30,
            color: '#C7C3BA',
            textAlign: 'center',
            lineHeight: 1.5,
          }),
          sticker(s4, 'stamp', 'SHIBUI', 420, 1200, 240, 68, {
            sublabel: 'VOL.01',
            color: '#FAF9F6',
            borderColor: '#FAF9F6',
            fontSize: 21,
          }),
        ],
      },
    ],
  };
}

/* ──────────────────────────────────────────────────────────────────────────
 * 13. MODA Y BELLEZA — Lookbook Neutro (4:5 · FREE)
 * ────────────────────────────────────────────────────────────────────────── */
function createLookbookNeutro(): CarouselProject {
  const [s1, s2, s3, s4] = [createId('s'), createId('s'), createId('s'), createId('s')];
  return {
    id: createId('proj'),
    title: 'Lookbook Neutro',
    format: '4:5',
    templateId: 'lookbook-neutro',
    updatedAt: new Date().toISOString(),
    slides: [
      {
        id: s1,
        label: 'Portada',
        backgroundColor: '#F7F5F2',
        elements: [
          txt(s1, 'LOOKBOOK · OTOÑO / INVIERNO', 84, 72, 912, 36, {
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 18,
            letterSpacing: 3.4,
            textAlign: 'center',
            color: '#6E6D6A',
          }),
          img(s1, IMG_CERAMICS, 'Estética neutra', 210, 150, 660, 860, { zIndex: 2 }),
          txt(s1, 'Esencia\nNeutra', 84, 1030, 912, 180, {
            fontFamily: 'Cormorant Garamond',
            fontSize: 96,
            fontStyle: 'italic',
            textAlign: 'center',
            lineHeight: 0.92,
            letterSpacing: -0.8,
          }),
          sticker(s1, 'page-num', '01 / 04', 450, 1244, 180, 38, { color: '#8C877E', fontSize: 19 }),
        ],
      },
      {
        id: s2,
        label: 'Silueta',
        backgroundColor: '#EAE5DD',
        elements: [
          img(s2, IMG_ARCH, 'Luz suave', 84, 110, 560, 1020, { zIndex: 2 }),
          txt(s2, 'Colección\n01', 690, 130, 310, 140, {
            fontFamily: 'Cormorant Garamond',
            fontSize: 64,
            fontStyle: 'italic',
            lineHeight: 0.96,
          }),
          shape(s2, 'line-h', 690, 310, 90, 1.5, { fill: '#141413', strokeWidth: 1.5, zIndex: 2 }),
          txt(s2, 'Texturas orgánicas, tonos arena y líneas pensadas para durar más de una temporada.', 690, 360, 310, 260, {
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 23,
            color: '#4E4A44',
            lineHeight: 1.65,
          }),
          txt(s2, 'LOOK 01', 690, 1084, 240, 38, {
            fontFamily: 'IBM Plex Mono',
            fontSize: 19,
            letterSpacing: 2,
            color: '#6E6D6A',
          }),
        ],
      },
      {
        id: s3,
        label: 'Detalle',
        backgroundColor: '#FAF9F6',
        elements: [
          img(s3, IMG_BOTANICAL, 'Detalle editorial', 260, 120, 560, 740, {
            zIndex: 2,
            frameStyle: 'print',
          }),
          txt(s3, 'La belleza\nde lo sutil.', 120, 930, 840, 160, {
            fontFamily: 'Cormorant Garamond',
            fontSize: 82,
            fontStyle: 'italic',
            textAlign: 'center',
            lineHeight: 0.98,
          }),
          txt(s3, 'piel luminosa · calma · lino', 180, 1126, 720, 38, {
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 20,
            letterSpacing: 2.2,
            textTransform: 'uppercase',
            textAlign: 'center',
            color: '#8C877E',
          }),
          sticker(s3, 'page-num', '03 / 04', 450, 1236, 180, 38, { color: '#8C877E', fontSize: 19 }),
        ],
      },
      {
        id: s4,
        label: 'Cierre',
        backgroundColor: '#E8E3D9',
        elements: [
          img(s4, IMG_MONOLITH, 'Cierre lookbook', 140, 130, 800, 720, { zIndex: 2, sepia: 10 }),
          txt(s4, 'Disponible en estudio.', 120, 930, 840, 90, {
            fontFamily: 'Cormorant Garamond',
            fontSize: 66,
            fontStyle: 'italic',
            textAlign: 'center',
          }),
          sticker(s4, 'badge', '@tu.atelier', 380, 1054, 320, 62, {
            color: '#FAF9F6',
            backgroundColor: '#141413',
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 22,
          }),
          sticker(s4, 'page-num', '04 / 04', 450, 1236, 180, 38, { color: '#6E6D6A', fontSize: 19 }),
        ],
      },
    ],
  };
}

/* ──────────────────────────────────────────────────────────────────────────
 * 14. MODA Y BELLEZA — Atelier de Belleza (9:16 · PRO)
 * ────────────────────────────────────────────────────────────────────────── */
function createAtelierDeBelleza(): CarouselProject {
  const [s1, s2, s3, s4] = [createId('s'), createId('s'), createId('s'), createId('s')];
  return {
    id: createId('proj'),
    title: 'Atelier de Belleza',
    format: '9:16',
    templateId: 'atelier-de-belleza',
    updatedAt: new Date().toISOString(),
    slides: [
      {
        id: s1,
        label: 'Portada',
        backgroundColor: '#F7F5F2',
        elements: [
          txt(s1, 'ATELIER · BEAUTÉ', 84, 210, 912, 40, {
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 20,
            letterSpacing: 4,
            textAlign: 'center',
            color: '#6E6D6A',
          }),
          img(s1, IMG_CERAMICS, 'Belleza minimalista', 150, 320, 780, 1020, {
            zIndex: 2,
            frameStyle: 'print',
          }),
          txt(s1, 'Ritual\nsereno.', 84, 1390, 912, 240, {
            fontFamily: 'Cormorant Garamond',
            fontSize: 124,
            fontStyle: 'italic',
            textAlign: 'center',
            lineHeight: 0.92,
          }),
        ],
      },
      {
        id: s2,
        label: 'Paso 01',
        backgroundColor: '#EAE5DD',
        elements: [
          img(s2, IMG_BOTANICAL, 'Pureza botánica', 120, 260, 840, 920, { zIndex: 2 }),
          txt(s2, '01 · TEXTURA', 120, 1250, 420, 40, {
            fontFamily: 'IBM Plex Mono',
            fontSize: 21,
            letterSpacing: 2.2,
            color: '#6E6D6A',
          }),
          txt(s2, 'Menos pasos,\nmejor intención.', 120, 1320, 840, 190, {
            fontFamily: 'Cormorant Garamond',
            fontSize: 88,
            fontStyle: 'italic',
            lineHeight: 0.98,
          }),
          sticker(s2, 'page-num', '02 / 04', 120, 1620, 180, 42, { color: '#6E6D6A', fontSize: 21 }),
        ],
      },
      {
        id: s3,
        label: 'Look',
        backgroundColor: '#FAF9F6',
        elements: [
          img(s3, IMG_ARCH, 'Vertical alta', 220, 250, 640, 960, { zIndex: 2 }),
          img(s3, IMG_DESK, 'Detalle', 620, 960, 340, 420, {
            rotation: 2,
            frameStyle: 'print',
            shadow: 'soft',
            zIndex: 4,
          }),
          txt(s3, 'luz cálida\nsobre la piel', 110, 1310, 470, 150, {
            fontFamily: 'Cormorant Garamond',
            fontSize: 64,
            fontStyle: 'italic',
            lineHeight: 0.98,
          }),
          sticker(s3, 'page-num', '03 / 04', 110, 1620, 180, 42, { color: '#6E6D6A', fontSize: 21 }),
        ],
      },
      {
        id: s4,
        label: 'Cierre',
        backgroundColor: '#23211E',
        elements: [
          img(s4, IMG_MONOLITH, 'Cierre editorial', 210, 310, 660, 820, {
            zIndex: 2,
            sepia: 8,
            shadow: 'deep',
          }),
          txt(s4, 'L’Atelier', 120, 1210, 840, 140, {
            fontFamily: 'Cormorant Garamond',
            fontSize: 120,
            fontStyle: 'italic',
            textAlign: 'center',
            color: '#FAF9F6',
          }),
          txt(s4, 'Nueva cápsula · 2026', 180, 1390, 720, 44, {
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 22,
            letterSpacing: 3,
            textTransform: 'uppercase',
            textAlign: 'center',
            color: '#C7C3BA',
          }),
          sticker(s4, 'badge', 'Ver colección', 350, 1500, 380, 68, {
            color: '#141413',
            backgroundColor: '#FAF9F6',
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 24,
          }),
        ],
      },
    ],
  };
}

export const CATALOG_PART_B: TemplateDefinition[] = [
  {
    id: 'tablero-continuo',
    name: 'Tablero Continuo',
    category: 'Moodboard',
    description: 'Moodboard panorámico real que cruza el corte con paleta cromática, washi tape y notas.',
    format: '4:5',
    slideCount: 4,
    tags: ['Moodboard', 'Panorámica', 'Gratis'],
    accentColor: '#8C6D53',
    isPro: false,
    createProject: createTableroContinuo,
  },
  {
    id: 'estudio-de-luz',
    name: 'Estudio de Luz',
    category: 'Moodboard',
    description: 'Dirección de arte continua con referencias de color, texturas minerales y notas manuscritas.',
    format: '4:5',
    slideCount: 4,
    tags: ['Moodboard', 'Panorámica', 'Pro'],
    accentColor: '#8C6D53',
    isPro: true,
    createProject: createEstudioDeLuz,
  },
  {
    id: 'revista-suiza',
    name: 'Revista Suiza',
    category: 'Editorial',
    description: 'Tipografía serif protagonista, filetes finos y retícula limpia estilo publicación contemporánea.',
    format: '4:5',
    slideCount: 4,
    tags: ['Editorial', 'Serif', 'Gratis'],
    accentColor: '#C84B31',
    isPro: false,
    createProject: createRevistaSuiza,
  },
  {
    id: 'monografia-silenciosa',
    name: 'Monografía Silenciosa',
    category: 'Editorial',
    description: 'Ensayo vertical 9:16 con aire generoso, capítulos cursivos y cierre con sello editorial.',
    format: '9:16',
    slideCount: 4,
    tags: ['Editorial', '9:16', 'Pro'],
    accentColor: '#C84B31',
    isPro: true,
    createProject: createMonografiaSilenciosa,
  },
  {
    id: 'lookbook-neutro',
    name: 'Lookbook Neutro',
    category: 'Moda y belleza',
    description: 'Composiciones verticalizadas con mucho aire, tonos arena y serif delicada para moda y skincare.',
    format: '4:5',
    slideCount: 4,
    tags: ['Moda', 'Lookbook', 'Gratis'],
    accentColor: '#8C6D53',
    isPro: false,
    createProject: createLookbookNeutro,
  },
  {
    id: 'atelier-de-belleza',
    name: 'Atelier de Belleza',
    category: 'Moda y belleza',
    description: 'Historia vertical 9:16 refinada en marfil, arena y espresso con estética de revista de moda.',
    format: '9:16',
    slideCount: 4,
    tags: ['Belleza', '9:16', 'Pro'],
    accentColor: '#8C6D53',
    isPro: true,
    createProject: createAtelierDeBelleza,
  },
];
