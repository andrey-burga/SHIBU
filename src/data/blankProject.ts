import type { CarouselProject, FormatId } from '../types/shibui';
import { createId } from '../utils/id';

export function createBlankProject(format: FormatId = '4:5'): CarouselProject {
  const s1 = createId('s');
  const s2 = createId('s');
  const s3 = createId('s');

  return {
    id: createId('proj'),
    title: 'Carrusel en blanco',
    format,
    updatedAt: new Date().toISOString(),
    slides: [
      {
        id: s1,
        label: 'Página 01',
        backgroundColor: '#FAF9F6',
        paperTexture: true,
        elements: [],
      },
      {
        id: s2,
        label: 'Página 02',
        backgroundColor: '#FAF9F6',
        paperTexture: true,
        elements: [],
      },
      {
        id: s3,
        label: 'Página 03',
        backgroundColor: '#FAF9F6',
        paperTexture: true,
        elements: [],
      },
    ],
  };
}
