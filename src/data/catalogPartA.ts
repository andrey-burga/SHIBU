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
 * 1. SCRAPBOOK — Diario de Recortes (4:5 · FREE)
 * ────────────────────────────────────────────────────────────────────────── */
function createDiarioDeRecortes(): CarouselProject {
  const [s1, s2, s3, s4] = [createId('s'), createId('s'), createId('s'), createId('s')];
  return {
    id: createId('proj'),
    title: 'Diario de Recortes',
    format: '4:5',
    templateId: 'diario-de-recortes',
    updatedAt: new Date().toISOString(),
    slides: [
      {
        id: s1,
        label: 'Portada',
        backgroundColor: '#EFECE6',
        paperTexture: true,
        elements: [
          sticker(s1, 'index-rule', 'Archivo personal', 76, 68, 928, 38, {
            sublabel: 'Otoño · 01',
            color: '#6E6D6A',
            fontSize: 21,
            fontFamily: 'IBM Plex Mono',
          }),
          img(s1, IMG_DESK, 'Mesa de estudio con cuaderno y café', 96, 178, 590, 740, {
            rotation: -3,
            zIndex: 3,
            sepia: 16,
            shadow: 'soft',
            frameStyle: 'print',
          }),
          tape(s1, 270, 148, 210, 48, -11, 'rgba(255,255,255,0.52)', 8),
          img(s1, IMG_BOTANICAL, 'Sombra botánica sobre cal', 540, 560, 430, 510, {
            rotation: 4,
            zIndex: 4,
            grayscale: true,
            contrast: 108,
            shadow: 'soft',
            frameStyle: 'print',
          }),
          tape(s1, 795, 540, 180, 44, 18, 'rgba(232,223,205,0.62)', 9),
          txt(s1, 'Pequeñas notas\ndel mes.', 88, 965, 560, 195, {
            fontFamily: 'Instrument Serif',
            fontSize: 96,
            fontStyle: 'italic',
            lineHeight: 0.96,
            letterSpacing: -1,
            zIndex: 6,
          }),
          txt(s1, 'momentos guardados\nsin prisa', 560, 1118, 430, 110, {
            fontFamily: 'Caveat',
            fontSize: 50,
            color: '#C84B31',
            rotation: -4,
            textAlign: 'right',
            lineHeight: 0.98,
            zIndex: 7,
          }),
          doodle(s1, 'doodle-star', 762, 232, 74, 74, '#C84B31', 12, 8),
          doodle(s1, 'doodle-arrow', 690, 340, 148, 86, '#141413', 28, 7),
          sticker(s1, 'page-num', '01 / 04', 84, 1252, 180, 40, { color: '#6E6D6A', fontSize: 21 }),
        ],
      },
      {
        id: s2,
        label: 'Luz',
        backgroundColor: '#EFECE6',
        paperTexture: true,
        elements: [
          img(s2, IMG_ARCH, 'Luz diagonal en interior de piedra', 112, 140, 740, 620, {
            rotation: 2,
            zIndex: 2,
            sepia: 14,
            frameStyle: 'print',
            shadow: 'soft',
          }),
          tape(s2, 150, 116, 190, 46, -18, 'rgba(255,255,255,0.52)', 9),
          tape(s2, 650, 718, 190, 44, -8, 'rgba(232,223,205,0.62)', 9),
          txt(s2, 'La luz de las\ncinco de la tarde.', 92, 825, 860, 190, {
            fontFamily: 'Playfair Display',
            fontSize: 78,
            fontWeight: 500,
            lineHeight: 1.04,
            letterSpacing: -1.4,
          }),
          txt(s2, 'anotado en la libreta · pág. 14', 94, 1020, 660, 66, {
            fontFamily: 'Caveat',
            fontSize: 48,
            color: '#6E6D6A',
            rotation: -1,
          }),
          doodle(s2, 'doodle-heart', 846, 860, 82, 76, '#C84B31', 10),
          shape(s2, 'line-h', 84, 1120, 912, 2, { fill: '#D4CFC5', strokeWidth: 1.5, zIndex: 2 }),
          txt(s2, 'A veces basta una esquina silenciosa para volver a mirar con calma.', 84, 1148, 860, 80, {
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 28,
            color: '#4A4946',
            lineHeight: 1.45,
          }),
          sticker(s2, 'page-num', '02 / 04', 84, 1252, 180, 40, { color: '#6E6D6A', fontSize: 21 }),
        ],
      },
      {
        id: s3,
        label: 'Recortes',
        backgroundColor: '#E9E5DC',
        paperTexture: true,
        elements: [
          txt(s3, 'Tres detalles\nque se quedaron.', 84, 92, 840, 180, {
            fontFamily: 'Instrument Serif',
            fontSize: 88,
            lineHeight: 0.98,
            letterSpacing: -1,
          }),
          img(s3, IMG_CERAMICS, 'Cerámica mate sobre lino', 90, 320, 470, 560, {
            rotation: -3,
            zIndex: 3,
            frameStyle: 'print',
            shadow: 'soft',
            sepia: 12,
          }),
          tape(s3, 224, 294, 190, 44, 5, 'rgba(255,255,255,0.52)', 8),
          img(s3, IMG_MONOLITH, 'Fachada de piedra suiza', 506, 470, 470, 560, {
            rotation: 3.5,
            zIndex: 4,
            grayscale: true,
            contrast: 106,
            frameStyle: 'print',
            shadow: 'soft',
          }),
          tape(s3, 680, 442, 186, 44, -9, 'rgba(232,223,205,0.62)', 9),
          txt(s3, '01 · textura natural', 110, 926, 360, 54, {
            fontFamily: 'Caveat',
            fontSize: 44,
            color: '#141413',
            rotation: -2,
          }),
          txt(s3, '02 · calma urbana', 540, 1064, 380, 54, {
            fontFamily: 'Caveat',
            fontSize: 44,
            color: '#C84B31',
            rotation: 2,
          }),
          doodle(s3, 'doodle-arrow', 380, 880, 130, 74, '#141413', 14),
          sticker(s3, 'page-num', '03 / 04', 84, 1252, 180, 40, { color: '#6E6D6A', fontSize: 21 }),
        ],
      },
      {
        id: s4,
        label: 'Cierre',
        backgroundColor: '#EFECE6',
        paperTexture: true,
        elements: [
          img(s4, IMG_GALLERY, 'Galería de arcos y escultura', 94, 250, 892, 540, {
            rotation: -1.5,
            zIndex: 2,
            grayscale: true,
            contrast: 105,
            frameStyle: 'print',
            shadow: 'soft',
          }),
          tape(s4, 434, 224, 220, 48, 3, 'rgba(255,255,255,0.54)', 8),
          txt(s4, 'Gracias por pasar\npor este diario.', 110, 855, 860, 180, {
            fontFamily: 'Instrument Serif',
            fontSize: 88,
            fontStyle: 'italic',
            textAlign: 'center',
            lineHeight: 1.0,
          }),
          doodle(s4, 'doodle-star', 840, 818, 66, 66, '#C84B31', -8),
          txt(s4, 'nos leemos la próxima semana', 160, 1060, 760, 70, {
            fontFamily: 'Caveat',
            fontSize: 52,
            color: '#6E6D6A',
            textAlign: 'center',
          }),
          sticker(s4, 'stamp', 'DIARIO', 440, 1152, 200, 56, {
            sublabel: '2026',
            color: '#141413',
            borderColor: '#141413',
            fontSize: 19,
          }),
          sticker(s4, 'page-num', '04 / 04', 84, 1252, 180, 40, { color: '#6E6D6A', fontSize: 21 }),
        ],
      },
    ],
  };
}

/* ──────────────────────────────────────────────────────────────────────────
 * 2. SCRAPBOOK — Archivo de Bolsillo (9:16 · PRO)
 * ────────────────────────────────────────────────────────────────────────── */
function createArchivoDeBolsillo(): CarouselProject {
  const [s1, s2, s3, s4] = [createId('s'), createId('s'), createId('s'), createId('s')];
  return {
    id: createId('proj'),
    title: 'Archivo de Bolsillo',
    format: '9:16',
    templateId: 'archivo-de-bolsillo',
    updatedAt: new Date().toISOString(),
    slides: [
      {
        id: s1,
        label: 'Portada',
        backgroundColor: '#EFECE6',
        paperTexture: true,
        elements: [
          sticker(s1, 'index-rule', 'Story scrapbook', 84, 210, 912, 42, {
            sublabel: '01 · 04',
            color: '#6E6D6A',
            fontSize: 22,
          }),
          txt(s1, 'Recortes de\nmi semana.', 84, 300, 900, 250, {
            fontFamily: 'Instrument Serif',
            fontSize: 122,
            fontStyle: 'italic',
            lineHeight: 0.96,
            letterSpacing: -1.5,
          }),
          img(s1, IMG_CERAMICS, 'Cerámica sobre lino', 110, 620, 640, 790, {
            rotation: -3,
            zIndex: 3,
            sepia: 16,
            frameStyle: 'print',
            shadow: 'soft',
          }),
          tape(s1, 310, 588, 220, 50, -10, 'rgba(255,255,255,0.52)', 9),
          img(s1, IMG_DESK, 'Mesa de estudio', 575, 990, 415, 510, {
            rotation: 5,
            zIndex: 4,
            grayscale: true,
            contrast: 108,
            frameStyle: 'print',
            shadow: 'soft',
          }),
          tape(s1, 745, 960, 175, 44, 16, 'rgba(232,223,205,0.6)', 9),
          doodle(s1, 'doodle-heart', 810, 660, 88, 82, '#C84B31', 12),
          txt(s1, 'desliza →', 120, 1525, 340, 80, {
            fontFamily: 'Caveat',
            fontSize: 58,
            color: '#C84B31',
            rotation: -4,
          }),
        ],
      },
      {
        id: s2,
        label: 'Ritual',
        backgroundColor: '#E9E5DC',
        paperTexture: true,
        elements: [
          img(s2, IMG_ARCH, 'Luz de mañana', 96, 260, 888, 720, {
            rotation: 1.5,
            zIndex: 2,
            sepia: 12,
            frameStyle: 'print',
            shadow: 'soft',
          }),
          tape(s2, 420, 234, 240, 50, -4, 'rgba(255,255,255,0.52)', 9),
          txt(s2, 'Un poco de silencio\nantes de empezar\nel día.', 96, 1080, 880, 280, {
            fontFamily: 'Playfair Display',
            fontSize: 82,
            lineHeight: 1.05,
            letterSpacing: -1.4,
          }),
          doodle(s2, 'doodle-arrow', 720, 1015, 160, 92, '#C84B31', -18),
          txt(s2, 'café tibio + libreta abierta', 96, 1410, 740, 84, {
            fontFamily: 'Caveat',
            fontSize: 58,
            color: '#6E6D6A',
          }),
          sticker(s2, 'page-num', '02 / 04', 84, 1660, 180, 44, { color: '#6E6D6A', fontSize: 23 }),
        ],
      },
      {
        id: s3,
        label: 'Doble',
        backgroundColor: '#EFECE6',
        paperTexture: true,
        elements: [
          img(s3, IMG_BOTANICAL, 'Ramas de olivo', 86, 250, 540, 680, {
            rotation: -3.5,
            zIndex: 3,
            grayscale: true,
            contrast: 108,
            frameStyle: 'print',
            shadow: 'soft',
          }),
          tape(s3, 180, 224, 190, 46, -15, 'rgba(232,223,205,0.62)', 9),
          img(s3, IMG_MONOLITH, 'Arquitectura minimalista', 454, 710, 540, 680, {
            rotation: 3.5,
            zIndex: 4,
            sepia: 14,
            frameStyle: 'print',
            shadow: 'soft',
          }),
          tape(s3, 684, 680, 190, 46, 14, 'rgba(255,255,255,0.52)', 9),
          doodle(s3, 'doodle-star', 775, 420, 84, 84, '#C84B31', 10),
          txt(s3, 'contrastes\nque inspiran', 96, 1080, 340, 160, {
            fontFamily: 'Caveat',
            fontSize: 56,
            color: '#141413',
            rotation: -4,
            lineHeight: 0.96,
          }),
          txt(s3, 'Apunte visual · 03', 84, 1490, 620, 56, {
            fontFamily: 'IBM Plex Mono',
            fontSize: 24,
            color: '#6E6D6A',
          }),
        ],
      },
      {
        id: s4,
        label: 'Fin',
        backgroundColor: '#EFECE6',
        paperTexture: true,
        elements: [
          img(s4, IMG_GALLERY, 'Arcos en galería', 108, 430, 864, 520, {
            rotation: -2,
            zIndex: 2,
            sepia: 18,
            frameStyle: 'print',
            shadow: 'soft',
          }),
          tape(s4, 130, 412, 180, 44, -22, 'rgba(255,255,255,0.52)', 9),
          tape(s4, 770, 916, 180, 44, 18, 'rgba(232,223,205,0.6)', 9),
          txt(s4, 'Fin del\ncapítulo.', 110, 1050, 860, 220, {
            fontFamily: 'Instrument Serif',
            fontSize: 120,
            fontStyle: 'italic',
            textAlign: 'center',
            lineHeight: 0.95,
          }),
          txt(s4, 'guarda este recuerdo', 160, 1310, 760, 80, {
            fontFamily: 'Caveat',
            fontSize: 58,
            color: '#C84B31',
            textAlign: 'center',
          }),
          doodle(s4, 'doodle-heart', 496, 1420, 88, 82, '#141413', -6),
        ],
      },
    ],
  };
}

/* ──────────────────────────────────────────────────────────────────────────
 * 3. POLAROID — Recuerdos Polaroid (4:5 · FREE)
 * ────────────────────────────────────────────────────────────────────────── */
function createRecuerdosPolaroid(): CarouselProject {
  const [s1, s2, s3, s4] = [createId('s'), createId('s'), createId('s'), createId('s')];
  return {
    id: createId('proj'),
    title: 'Recuerdos Polaroid',
    format: '4:5',
    templateId: 'recuerdos-polaroid',
    updatedAt: new Date().toISOString(),
    slides: [
      {
        id: s1,
        label: 'Portada',
        backgroundColor: '#E8E3D9',
        paperTexture: true,
        elements: [
          img(s1, IMG_CERAMICS, 'Cerámica matinal', 102, 165, 590, 740, {
            rotation: -4,
            zIndex: 3,
            frameStyle: 'polaroid',
            polaroidCaption: 'mañana tranquila en casa',
            captionFont: 'Caveat',
          }),
          img(s1, IMG_DESK, 'Cuaderno y café', 462, 430, 500, 620, {
            rotation: 4.5,
            zIndex: 4,
            frameStyle: 'polaroid',
            polaroidCaption: 'notas · oct 26',
            captionFont: 'Caveat',
            sepia: 12,
          }),
          tape(s1, 300, 135, 185, 44, -9, 'rgba(255,255,255,0.52)', 8),
          txt(s1, 'INSTANTÁNEAS DE OTOÑO', 84, 72, 640, 38, {
            fontFamily: 'IBM Plex Mono',
            fontSize: 20,
            letterSpacing: 2,
            color: '#6E6D6A',
          }),
          txt(s1, 'Cuatro fotos\ncon alma.', 84, 1080, 720, 150, {
            fontFamily: 'Instrument Serif',
            fontSize: 78,
            fontStyle: 'italic',
            lineHeight: 0.96,
          }),
          doodle(s1, 'doodle-star', 862, 1088, 72, 72, '#C84B31', 10),
        ],
      },
      {
        id: s2,
        label: 'Única',
        backgroundColor: '#EFECE6',
        paperTexture: true,
        elements: [
          img(s2, IMG_ARCH, 'Arco con luz natural', 180, 145, 720, 910, {
            rotation: -2,
            zIndex: 3,
            frameStyle: 'polaroid',
            polaroidCaption: 'la hora dorada exacta',
            captionFont: 'Caveat',
          }),
          tape(s2, 446, 114, 196, 46, 3, 'rgba(255,255,255,0.52)', 9),
          txt(s2, 'Guardar lo simple antes de que pase.', 110, 1110, 860, 86, {
            fontFamily: 'Cormorant Garamond',
            fontSize: 42,
            fontStyle: 'italic',
            textAlign: 'center',
            color: '#3A3835',
          }),
          sticker(s2, 'page-num', '02 / 04', 450, 1236, 180, 40, { color: '#6E6D6A', fontSize: 21 }),
        ],
      },
      {
        id: s3,
        label: 'Par',
        backgroundColor: '#E5E0D6',
        paperTexture: true,
        elements: [
          img(s3, IMG_BOTANICAL, 'Rama y sombra', 92, 230, 470, 600, {
            rotation: -5,
            zIndex: 3,
            frameStyle: 'polaroid',
            polaroidCaption: 'sombra de olivo',
            captionFont: 'Cormorant Garamond',
            grayscale: true,
            contrast: 108,
          }),
          img(s3, IMG_MONOLITH, 'Piedra clara', 518, 430, 470, 600, {
            rotation: 4,
            zIndex: 4,
            frameStyle: 'polaroid',
            polaroidCaption: 'paseo de domingo',
            captionFont: 'Caveat',
            sepia: 10,
          }),
          doodle(s3, 'doodle-arrow', 580, 260, 150, 90, '#141413', 54),
          txt(s3, 'Memoria\ncompartida.', 84, 96, 560, 120, {
            fontFamily: 'Instrument Serif',
            fontSize: 70,
            lineHeight: 0.98,
          }),
          txt(s3, 'dos instantáneas, un mismo día', 100, 1110, 620, 66, {
            fontFamily: 'Caveat',
            fontSize: 46,
            color: '#6E6D6A',
          }),
          sticker(s3, 'page-num', '03 / 04', 84, 1244, 180, 40, { color: '#6E6D6A', fontSize: 21 }),
        ],
      },
      {
        id: s4,
        label: 'Álbum',
        backgroundColor: '#EFECE6',
        paperTexture: true,
        elements: [
          img(s4, IMG_GALLERY, 'Sala minimalista', 132, 210, 816, 620, {
            rotation: 1.5,
            zIndex: 3,
            frameStyle: 'polaroid',
            polaroidCaption: 'el último recuerdo del carrete',
            captionFont: 'Caveat',
            sepia: 14,
          }),
          tape(s4, 154, 192, 175, 42, -24, 'rgba(232,223,205,0.62)', 9),
          txt(s4, 'Fin del carrete.', 120, 920, 840, 110, {
            fontFamily: 'Instrument Serif',
            fontSize: 94,
            fontStyle: 'italic',
            textAlign: 'center',
          }),
          doodle(s4, 'doodle-heart', 502, 1054, 76, 70, '#C84B31', -5),
          txt(s4, '@tu.archivo', 290, 1162, 500, 48, {
            fontFamily: 'IBM Plex Mono',
            fontSize: 22,
            textAlign: 'center',
            color: '#6E6D6A',
          }),
        ],
      },
    ],
  };
}

/* ──────────────────────────────────────────────────────────────────────────
 * 4. POLAROID — Tira Instantánea (9:16 · PRO)
 * ────────────────────────────────────────────────────────────────────────── */
function createTiraInstantanea(): CarouselProject {
  const [s1, s2, s3, s4] = [createId('s'), createId('s'), createId('s'), createId('s')];
  return {
    id: createId('proj'),
    title: 'Tira Instantánea',
    format: '9:16',
    templateId: 'tira-instantanea',
    updatedAt: new Date().toISOString(),
    slides: [
      {
        id: s1,
        label: 'Portada',
        backgroundColor: '#E8E3D9',
        paperTexture: true,
        elements: [
          img(s1, IMG_DESK, 'Cuaderno de viaje', 175, 290, 730, 910, {
            rotation: -2.5,
            zIndex: 3,
            frameStyle: 'polaroid',
            polaroidCaption: 'carrete nº 04 · otoño',
            captionFont: 'Caveat',
          }),
          tape(s1, 430, 260, 220, 50, 4, 'rgba(255,255,255,0.52)', 9),
          txt(s1, 'Mis fotos\nfavoritas.', 96, 1280, 888, 220, {
            fontFamily: 'Instrument Serif',
            fontSize: 112,
            fontStyle: 'italic',
            textAlign: 'center',
            lineHeight: 0.96,
          }),
          doodle(s1, 'doodle-star', 840, 1264, 72, 72, '#C84B31', 12),
        ],
      },
      {
        id: s2,
        label: 'Cascada',
        backgroundColor: '#EFECE6',
        paperTexture: true,
        elements: [
          img(s2, IMG_ARCH, 'Arco de luz', 110, 240, 560, 700, {
            rotation: -4,
            zIndex: 2,
            frameStyle: 'polaroid',
            polaroidCaption: '01 · luz',
            captionFont: 'Caveat',
          }),
          img(s2, IMG_CERAMICS, 'Cerámica', 410, 730, 560, 700, {
            rotation: 4,
            zIndex: 3,
            frameStyle: 'polaroid',
            polaroidCaption: '02 · calma',
            captionFont: 'Caveat',
          }),
          tape(s2, 290, 212, 190, 46, -11, 'rgba(232,223,205,0.62)', 8),
          doodle(s2, 'doodle-arrow', 720, 440, 145, 88, '#141413', 48),
          txt(s2, 'HISTORIA · 02', 84, 1590, 320, 44, {
            fontFamily: 'IBM Plex Mono',
            fontSize: 22,
            color: '#6E6D6A',
          }),
        ],
      },
      {
        id: s3,
        label: 'Detalle',
        backgroundColor: '#E5E0D6',
        paperTexture: true,
        elements: [
          img(s3, IMG_BOTANICAL, 'Detalle botánico', 190, 360, 700, 870, {
            rotation: 2.5,
            zIndex: 3,
            frameStyle: 'polaroid',
            polaroidCaption: 'lo sencillo nunca pasa de moda',
            captionFont: 'Caveat',
            grayscale: true,
            contrast: 108,
          }),
          tape(s3, 215, 336, 190, 46, -24, 'rgba(255,255,255,0.52)', 9),
          txt(s3, 'frame 03 · 35mm look', 120, 1340, 840, 46, {
            fontFamily: 'IBM Plex Mono',
            fontSize: 22,
            textAlign: 'center',
            color: '#6E6D6A',
          }),
          doodle(s3, 'doodle-heart', 496, 1435, 88, 82, '#C84B31', -6),
        ],
      },
      {
        id: s4,
        label: 'Cierre',
        backgroundColor: '#EFECE6',
        paperTexture: true,
        elements: [
          img(s4, IMG_MONOLITH, 'Arquitectura', 125, 300, 500, 620, {
            rotation: -3.5,
            zIndex: 3,
            frameStyle: 'polaroid',
            polaroidCaption: 'ciudad',
            captionFont: 'Caveat',
          }),
          img(s4, IMG_GALLERY, 'Galería', 395, 620, 560, 520, {
            rotation: 3,
            zIndex: 4,
            frameStyle: 'polaroid',
            polaroidCaption: 'museo',
            captionFont: 'Caveat',
          }),
          txt(s4, 'Gracias por\nver hasta aquí.', 100, 1240, 880, 210, {
            fontFamily: 'Instrument Serif',
            fontSize: 104,
            fontStyle: 'italic',
            textAlign: 'center',
            lineHeight: 0.98,
          }),
          txt(s4, 'hasta el próximo rollo', 160, 1490, 760, 72, {
            fontFamily: 'Caveat',
            fontSize: 54,
            color: '#C84B31',
            textAlign: 'center',
          }),
        ],
      },
    ],
  };
}

/* ──────────────────────────────────────────────────────────────────────────
 * 5. SUPERPUESTO — Capas en Sombra (4:5 · FREE)
 * ────────────────────────────────────────────────────────────────────────── */
function createCapasEnSombra(): CarouselProject {
  const [s1, s2, s3, s4] = [createId('s'), createId('s'), createId('s'), createId('s')];
  return {
    id: createId('proj'),
    title: 'Capas en Sombra',
    format: '4:5',
    templateId: 'capas-en-sombra',
    updatedAt: new Date().toISOString(),
    slides: [
      {
        id: s1,
        label: 'Apertura',
        backgroundColor: '#181715',
        elements: [
          shape(s1, 'circle', 420, -120, 760, 760, {
            fill: '#3B2F28',
            opacity: 0.55,
            zIndex: 1,
          }),
          img(s1, IMG_MONOLITH, 'Volumen arquitectónico', 84, 150, 520, 680, {
            rotation: -3,
            zIndex: 2,
            shadow: 'deep',
            grayscale: true,
            contrast: 108,
          }),
          img(s1, IMG_CERAMICS, 'Cerámica cálida', 380, 310, 540, 680, {
            rotation: 2.5,
            zIndex: 4,
            shadow: 'deep',
          }),
          img(s1, IMG_ARCH, 'Detalle de luz', 620, 820, 360, 360, {
            rotation: -2,
            zIndex: 5,
            shadow: 'deep',
            borderRadius: 2,
          }),
          txt(s1, 'Profundidad\ny silencio.', 84, 980, 640, 210, {
            fontFamily: 'Instrument Serif',
            fontSize: 102,
            fontStyle: 'italic',
            color: '#FAF9F6',
            lineHeight: 0.96,
            zIndex: 7,
          }),
          sticker(s1, 'index-rule', 'Superpuesto · 01', 84, 68, 912, 40, {
            sublabel: '4:5',
            color: '#C7C3BA',
            fontSize: 20,
          }),
        ],
      },
      {
        id: s2,
        label: 'Capas',
        backgroundColor: '#1C1A18',
        elements: [
          img(s2, IMG_GALLERY, 'Fondo de galería', 0, 0, 1080, 1350, {
            zIndex: 1,
            opacity: 0.24,
            grayscale: true,
          }),
          img(s2, IMG_DESK, 'Estudio', 100, 220, 520, 660, {
            rotation: -4,
            zIndex: 3,
            shadow: 'deep',
          }),
          img(s2, IMG_BOTANICAL, 'Olivo', 460, 410, 520, 660, {
            rotation: 3,
            zIndex: 4,
            shadow: 'deep',
            sepia: 10,
          }),
          txt(s2, 'Cada imagen sostiene\na la siguiente.', 92, 1110, 880, 150, {
            fontFamily: 'Cormorant Garamond',
            fontSize: 56,
            fontStyle: 'italic',
            color: '#FAF9F6',
            lineHeight: 1.1,
            zIndex: 6,
          }),
          sticker(s2, 'page-num', '02 / 04', 84, 72, 180, 40, { color: '#C7C3BA', fontSize: 21 }),
        ],
      },
      {
        id: s3,
        label: 'Contraste',
        backgroundColor: '#141413',
        elements: [
          img(s3, IMG_ARCH, 'Luz', 140, 130, 800, 620, {
            rotation: 0,
            zIndex: 2,
            shadow: 'deep',
          }),
          shape(s3, 'rect', 100, 690, 540, 430, {
            fill: '#FAF9F6',
            zIndex: 4,
          }),
          txt(s3, 'El peso de la sombra\ntambién cuenta\nuna historia.', 142, 748, 456, 300, {
            fontFamily: 'Instrument Serif',
            fontSize: 66,
            color: '#141413',
            lineHeight: 1.04,
            zIndex: 6,
          }),
          img(s3, IMG_MONOLITH, 'Detalle piedra', 590, 770, 380, 450, {
            rotation: 4,
            zIndex: 5,
            shadow: 'deep',
          }),
          sticker(s3, 'page-num', '03 / 04', 84, 1252, 180, 40, { color: '#C7C3BA', fontSize: 21 }),
        ],
      },
      {
        id: s4,
        label: 'Final',
        backgroundColor: '#181715',
        elements: [
          shape(s4, 'circle', 220, 260, 640, 640, {
            fill: '#C84B31',
            opacity: 0.14,
            zIndex: 1,
          }),
          img(s4, IMG_CERAMICS, 'Vasija', 240, 190, 600, 720, {
            rotation: -2,
            zIndex: 3,
            shadow: 'deep',
          }),
          txt(s4, 'Construye con calma.', 110, 990, 860, 110, {
            fontFamily: 'Instrument Serif',
            fontSize: 92,
            fontStyle: 'italic',
            textAlign: 'center',
            color: '#FAF9F6',
            zIndex: 5,
          }),
          sticker(s4, 'badge', 'Guardar inspiración', 340, 1130, 400, 66, {
            color: '#141413',
            backgroundColor: '#FAF9F6',
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 23,
          }),
          sticker(s4, 'page-num', '04 / 04', 84, 1252, 180, 40, { color: '#A5A29B', fontSize: 21 }),
        ],
      },
    ],
  };
}

/* ──────────────────────────────────────────────────────────────────────────
 * 6. SUPERPUESTO — Noche de Galería (9:16 · PRO)
 * ────────────────────────────────────────────────────────────────────────── */
function createNocheDeGaleria(): CarouselProject {
  const [s1, s2, s3, s4] = [createId('s'), createId('s'), createId('s'), createId('s')];
  return {
    id: createId('proj'),
    title: 'Noche de Galería',
    format: '9:16',
    templateId: 'noche-de-galeria',
    updatedAt: new Date().toISOString(),
    slides: [
      {
        id: s1,
        label: 'Portada',
        backgroundColor: '#1C1A18',
        elements: [
          shape(s1, 'circle', -160, 120, 820, 820, {
            fill: '#8C6D53',
            opacity: 0.22,
            zIndex: 1,
          }),
          img(s1, IMG_GALLERY, 'Sala nocturna', 90, 310, 740, 560, {
            rotation: -3,
            zIndex: 2,
            shadow: 'deep',
            grayscale: true,
          }),
          img(s1, IMG_CERAMICS, 'Obra central', 340, 680, 630, 760, {
            rotation: 3.5,
            zIndex: 4,
            shadow: 'deep',
          }),
          doodle(s1, 'doodle-star', 825, 290, 82, 82, '#FAF9F6', 8, 7, 0.8),
          txt(s1, 'Archivo\nnocturno.', 92, 1340, 740, 260, {
            fontFamily: 'Cormorant Garamond',
            fontSize: 120,
            fontStyle: 'italic',
            color: '#FAF9F6',
            lineHeight: 0.94,
            zIndex: 7,
          }),
        ],
      },
      {
        id: s2,
        label: 'Pila',
        backgroundColor: '#141413',
        elements: [
          img(s2, IMG_MONOLITH, 'Piedra', 100, 260, 560, 660, {
            rotation: -5,
            zIndex: 2,
            shadow: 'deep',
            opacity: 0.85,
          }),
          img(s2, IMG_ARCH, 'Luz', 390, 520, 560, 660, {
            rotation: 2.5,
            zIndex: 3,
            shadow: 'deep',
          }),
          img(s2, IMG_BOTANICAL, 'Hoja', 150, 960, 480, 560, {
            rotation: -2,
            zIndex: 4,
            shadow: 'deep',
            grayscale: true,
          }),
          txt(s2, 'Tres planos.\nUn solo pulso.', 560, 1280, 440, 180, {
            fontFamily: 'Instrument Serif',
            fontSize: 66,
            fontStyle: 'italic',
            color: '#FAF9F6',
            textAlign: 'right',
            lineHeight: 1.0,
            zIndex: 6,
          }),
        ],
      },
      {
        id: s3,
        label: 'Foco',
        backgroundColor: '#1C1A18',
        elements: [
          img(s3, IMG_DESK, 'Fondo sutil', 0, 0, 1080, 1920, {
            zIndex: 1,
            opacity: 0.18,
            grayscale: true,
          }),
          img(s3, IMG_CERAMICS, 'Centro', 180, 420, 720, 880, {
            rotation: 0,
            zIndex: 3,
            shadow: 'deep',
            frameStyle: 'print',
          }),
          txt(s3, '«Lo esencial brilla\ncuando bajas las luces.»', 110, 1390, 860, 180, {
            fontFamily: 'Cormorant Garamond',
            fontSize: 60,
            fontStyle: 'italic',
            color: '#FAF9F6',
            textAlign: 'center',
            lineHeight: 1.12,
            zIndex: 6,
          }),
        ],
      },
      {
        id: s4,
        label: 'Epílogo',
        backgroundColor: '#141413',
        elements: [
          shape(s4, 'frame', 84, 240, 912, 1360, {
            stroke: '#3A3835',
            strokeWidth: 2,
            zIndex: 1,
          }),
          img(s4, IMG_ARCH, 'Cierre', 230, 400, 620, 740, {
            rotation: 2,
            zIndex: 3,
            shadow: 'deep',
          }),
          doodle(s4, 'doodle-star', 498, 1210, 84, 84, '#C84B31', 0, 6),
          txt(s4, 'SHIBUI · NOCHE', 180, 1350, 720, 56, {
            fontFamily: 'IBM Plex Mono',
            fontSize: 24,
            letterSpacing: 3,
            textAlign: 'center',
            color: '#C7C3BA',
            zIndex: 6,
          }),
        ],
      },
    ],
  };
}

/* ──────────────────────────────────────────────────────────────────────────
 * 7. CUADRÍCULA — Photo Dump Editorial (4:5 · FREE)
 * ────────────────────────────────────────────────────────────────────────── */
function createPhotoDumpOrganico(): CarouselProject {
  const [s1, s2, s3, s4] = [createId('s'), createId('s'), createId('s'), createId('s')];
  return {
    id: createId('proj'),
    title: 'Photo Dump Editorial',
    format: '4:5',
    templateId: 'photo-dump-organico',
    updatedAt: new Date().toISOString(),
    slides: [
      {
        id: s1,
        label: 'Portada 2×2',
        backgroundColor: '#FAF9F6',
        paperTexture: true,
        elements: [
          sticker(s1, 'index-rule', 'Photo dump · octubre', 72, 62, 936, 38, {
            sublabel: '01 — 04',
            color: '#6E6D6A',
            fontSize: 20,
          }),
          img(s1, IMG_CERAMICS, 'Cerámica', 72, 130, 458, 490, { zIndex: 2 }),
          img(s1, IMG_DESK, 'Estudio', 550, 130, 458, 490, { zIndex: 2 }),
          img(s1, IMG_BOTANICAL, 'Botánica', 72, 640, 458, 490, { zIndex: 2 }),
          img(s1, IMG_ARCH, 'Arquitectura', 550, 640, 458, 490, { zIndex: 2 }),
          txt(s1, 'Últimamente.', 72, 1166, 620, 108, {
            fontFamily: 'Instrument Serif',
            fontSize: 82,
            fontStyle: 'italic',
            lineHeight: 0.96,
          }),
          txt(s1, 'pequeño resumen real', 600, 1196, 408, 60, {
            fontFamily: 'Caveat',
            fontSize: 44,
            color: '#C84B31',
            textAlign: 'right',
          }),
        ],
      },
      {
        id: s2,
        label: 'Asimétrica',
        backgroundColor: '#FAF9F6',
        elements: [
          img(s2, IMG_ARCH, 'Foto principal', 72, 72, 600, 960, { zIndex: 2 }),
          img(s2, IMG_CERAMICS, 'Detalle arriba', 694, 72, 314, 468, { zIndex: 2 }),
          img(s2, IMG_MONOLITH, 'Detalle abajo', 694, 564, 314, 468, { zIndex: 2, grayscale: true }),
          shape(s2, 'line-h', 72, 1084, 936, 2, { fill: '#E5E2DC', strokeWidth: 1.5, zIndex: 2 }),
          txt(s2, '02 · Días de luz lenta', 72, 1120, 620, 48, {
            fontFamily: 'Playfair Display',
            fontSize: 38,
            fontWeight: 500,
          }),
          txt(s2, 'Cuatro esquinas, una misma calma.', 72, 1180, 720, 54, {
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 25,
            color: '#6E6D6A',
          }),
          sticker(s2, 'page-num', '02 / 04', 860, 1134, 150, 40, { color: '#6E6D6A', fontSize: 20 }),
        ],
      },
      {
        id: s3,
        label: 'Tríptico',
        backgroundColor: '#EFECE6',
        paperTexture: true,
        elements: [
          txt(s3, 'Tira de tres', 72, 72, 600, 78, {
            fontFamily: 'Instrument Serif',
            fontSize: 70,
          }),
          img(s3, IMG_DESK, 'Uno', 72, 200, 298, 720, { zIndex: 2 }),
          img(s3, IMG_BOTANICAL, 'Dos', 391, 200, 298, 720, { zIndex: 2 }),
          img(s3, IMG_CERAMICS, 'Tres', 710, 200, 298, 720, { zIndex: 2 }),
          txt(s3, '01 · mañana', 72, 954, 298, 40, { fontFamily: 'IBM Plex Mono', fontSize: 19, color: '#6E6D6A' }),
          txt(s3, '02 · sombra', 391, 954, 298, 40, { fontFamily: 'IBM Plex Mono', fontSize: 19, color: '#6E6D6A' }),
          txt(s3, '03 · textura', 710, 954, 298, 40, { fontFamily: 'IBM Plex Mono', fontSize: 19, color: '#6E6D6A' }),
          txt(s3, 'sin filtros pesados, solo luz natural', 72, 1084, 720, 68, {
            fontFamily: 'Caveat',
            fontSize: 48,
            color: '#C84B31',
          }),
          sticker(s3, 'page-num', '03 / 04', 858, 1236, 150, 40, { color: '#6E6D6A', fontSize: 20 }),
        ],
      },
      {
        id: s4,
        label: 'Cierre',
        backgroundColor: '#FAF9F6',
        elements: [
          img(s4, IMG_GALLERY, 'Panorámica cierre', 72, 120, 936, 620, { zIndex: 2 }),
          img(s4, IMG_MONOLITH, 'Cuadro izq', 72, 764, 456, 360, { zIndex: 2 }),
          img(s4, IMG_ARCH, 'Cuadro der', 552, 764, 456, 360, { zIndex: 2 }),
          txt(s4, 'Nos vemos en el próximo dump.', 72, 1172, 780, 64, {
            fontFamily: 'Instrument Serif',
            fontSize: 54,
            fontStyle: 'italic',
          }),
          sticker(s4, 'page-num', '04 / 04', 862, 1190, 146, 40, { color: '#6E6D6A', fontSize: 20 }),
        ],
      },
    ],
  };
}

/* ──────────────────────────────────────────────────────────────────────────
 * 8. CUADRÍCULA — Mosaico de Temporada (4:5 · PRO)
 * ────────────────────────────────────────────────────────────────────────── */
function createMosaicoDeTemporada(): CarouselProject {
  const [s1, s2, s3, s4] = [createId('s'), createId('s'), createId('s'), createId('s')];
  return {
    id: createId('proj'),
    title: 'Mosaico de Temporada',
    format: '4:5',
    templateId: 'mosaico-de-temporada',
    updatedAt: new Date().toISOString(),
    slides: [
      {
        id: s1,
        label: 'Contact sheet',
        backgroundColor: '#F6F4F0',
        elements: [
          txt(s1, 'CONTACT SHEET · 06 FRAMES', 72, 62, 760, 36, {
            fontFamily: 'IBM Plex Mono',
            fontSize: 19,
            letterSpacing: 1.8,
            color: '#6E6D6A',
          }),
          img(s1, IMG_ARCH, 'F01', 72, 130, 298, 430, { frameStyle: 'print', zIndex: 2 }),
          img(s1, IMG_CERAMICS, 'F02', 391, 130, 298, 430, { frameStyle: 'print', zIndex: 2 }),
          img(s1, IMG_DESK, 'F03', 710, 130, 298, 430, { frameStyle: 'print', zIndex: 2 }),
          img(s1, IMG_BOTANICAL, 'F04', 72, 586, 298, 430, { frameStyle: 'print', grayscale: true, zIndex: 2 }),
          img(s1, IMG_MONOLITH, 'F05', 391, 586, 298, 430, { frameStyle: 'print', grayscale: true, zIndex: 2 }),
          img(s1, IMG_GALLERY, 'F06', 710, 586, 298, 430, { frameStyle: 'print', zIndex: 2 }),
          txt(s1, 'Edición de temporada', 72, 1090, 936, 100, {
            fontFamily: 'Playfair Display',
            fontSize: 70,
            fontWeight: 500,
            letterSpacing: -1.4,
          }),
          txt(s1, 'Seis instantes seleccionados en retícula limpia.', 72, 1196, 780, 44, {
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 24,
            color: '#6E6D6A',
          }),
        ],
      },
      {
        id: s2,
        label: 'Díptico',
        backgroundColor: '#FFFFFF',
        elements: [
          img(s2, IMG_CERAMICS, 'A', 72, 92, 456, 860, { zIndex: 2 }),
          img(s2, IMG_ARCH, 'B', 552, 92, 456, 860, { zIndex: 2 }),
          txt(s2, 'A · Objeto', 72, 982, 400, 38, { fontFamily: 'IBM Plex Mono', fontSize: 19, color: '#6E6D6A' }),
          txt(s2, 'B · Espacio', 552, 982, 400, 38, { fontFamily: 'IBM Plex Mono', fontSize: 19, color: '#6E6D6A' }),
          txt(s2, 'Equilibrio en proporciones gemelas.', 72, 1090, 936, 100, {
            fontFamily: 'Cormorant Garamond',
            fontSize: 58,
            fontStyle: 'italic',
          }),
          sticker(s2, 'page-num', '02 / 04', 862, 1238, 146, 40, { color: '#6E6D6A', fontSize: 20 }),
        ],
      },
      {
        id: s3,
        label: 'Cuadro',
        backgroundColor: '#EFECE6',
        elements: [
          img(s3, IMG_DESK, 'Principal', 72, 92, 936, 560, { zIndex: 2 }),
          img(s3, IMG_BOTANICAL, 'Izq', 72, 676, 456, 456, { zIndex: 2, sepia: 12 }),
          img(s3, IMG_MONOLITH, 'Der', 552, 676, 456, 456, { zIndex: 2, grayscale: true }),
          txt(s3, 'Geometría modular · 03', 72, 1184, 620, 44, {
            fontFamily: 'IBM Plex Mono',
            fontSize: 21,
            color: '#6E6D6A',
          }),
          sticker(s3, 'swipe-arrow', 'Siguiente', 766, 1180, 242, 44, {
            color: '#141413',
            fontFamily: 'Plus Jakarta Sans',
            fontSize: 21,
          }),
        ],
      },
      {
        id: s4,
        label: 'Archivo',
        backgroundColor: '#141413',
        elements: [
          img(s4, IMG_GALLERY, 'Final', 72, 180, 936, 620, { zIndex: 2, frameStyle: 'print' }),
          txt(s4, 'Archivo cerrado.', 72, 890, 936, 110, {
            fontFamily: 'Playfair Display',
            fontSize: 78,
            color: '#FAF9F6',
            textAlign: 'center',
          }),
          txt(s4, 'Mosaico de temporada · 2026', 180, 1020, 720, 44, {
            fontFamily: 'IBM Plex Mono',
            fontSize: 21,
            color: '#A5A29B',
            textAlign: 'center',
          }),
          sticker(s4, 'page-num', '04 / 04', 450, 1236, 180, 40, { color: '#A5A29B', fontSize: 20 }),
        ],
      },
    ],
  };
}

export const CATALOG_PART_A: TemplateDefinition[] = [
  {
    id: 'diario-de-recortes',
    name: 'Diario de Recortes',
    category: 'Scrapbook',
    description: 'Collage sobre papel cálido con cinta washi translúcida, fotos rotadas y doodles finos.',
    format: '4:5',
    slideCount: 4,
    tags: ['Scrapbook', 'Collage', 'Gratis'],
    accentColor: '#C84B31',
    isPro: false,
    createProject: createDiarioDeRecortes,
  },
  {
    id: 'archivo-de-bolsillo',
    name: 'Archivo de Bolsillo',
    category: 'Scrapbook',
    description: 'Historia vertical tipo cuaderno personal con recortes superpuestos y notas en Caveat.',
    format: '9:16',
    slideCount: 4,
    tags: ['Scrapbook', '9:16', 'Pro'],
    accentColor: '#C84B31',
    isPro: true,
    createProject: createArchivoDeBolsillo,
  },
  {
    id: 'recuerdos-polaroid',
    name: 'Recuerdos Polaroid',
    category: 'Polaroid',
    description: 'Marcos de impresión instantánea superpuestos con sombra suave y pies manuscritos.',
    format: '4:5',
    slideCount: 4,
    tags: ['Polaroid', 'Instantáneas', 'Gratis'],
    accentColor: '#8C6D53',
    isPro: false,
    createProject: createRecuerdosPolaroid,
  },
  {
    id: 'tira-instantanea',
    name: 'Tira Instantánea',
    category: 'Polaroid',
    description: 'Secuencia vertical de Polaroids encadenadas con cinta adhesiva y serif sutil.',
    format: '9:16',
    slideCount: 4,
    tags: ['Polaroid', '9:16', 'Pro'],
    accentColor: '#8C6D53',
    isPro: true,
    createProject: createTiraInstantanea,
  },
  {
    id: 'capas-en-sombra',
    name: 'Capas en Sombra',
    category: 'Superpuesto',
    description: 'Fotos apiladas en profundidad sobre fondo carbón con sombras suaves y contraste serif.',
    format: '4:5',
    slideCount: 4,
    tags: ['Superpuesto', 'Oscuro', 'Gratis'],
    accentColor: '#C84B31',
    isPro: false,
    createProject: createCapasEnSombra,
  },
  {
    id: 'noche-de-galeria',
    name: 'Noche de Galería',
    category: 'Superpuesto',
    description: 'Composición vertical en espresso profundo con planos escalonados y luz difusa.',
    format: '9:16',
    slideCount: 4,
    tags: ['Superpuesto', '9:16', 'Pro'],
    accentColor: '#8C6D53',
    isPro: true,
    createProject: createNocheDeGaleria,
  },
  {
    id: 'photo-dump-organico',
    name: 'Photo Dump Editorial',
    category: 'Cuadrícula',
    description: 'Cuadrículas equilibradas de 2, 3 y 4 fotos estilo photo dump con notas cálidas.',
    format: '4:5',
    slideCount: 4,
    tags: ['Cuadrícula', 'Photo dump', 'Gratis'],
    accentColor: '#141413',
    isPro: false,
    createProject: createPhotoDumpOrganico,
  },
  {
    id: 'mosaico-de-temporada',
    name: 'Mosaico de Temporada',
    category: 'Cuadrícula',
    description: 'Contact sheet contemporáneo con marcos de impresión y numeración monospace.',
    format: '4:5',
    slideCount: 4,
    tags: ['Cuadrícula', 'Contact sheet', 'Pro'],
    accentColor: '#141413',
    isPro: true,
    createProject: createMosaicoDeTemporada,
  },
];
