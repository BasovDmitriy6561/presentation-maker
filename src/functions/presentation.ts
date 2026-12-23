import type { Presentation } from '../types/presentation.js';
import type { Slide } from '../types/slide.js';
import { generateId } from './id.js';

function createDefaultSlide(name: string): Slide {
  return {
    id: generateId(),
    name,
    background: { type: 'none' },
    objects: [],
  };
}

function createPresentation(name: string): Presentation {
  const defaultSlide = createDefaultSlide('Слайд 1');
  return {
    id: generateId(),
    name,
    slides: [defaultSlide],
  };
}

function updatePresentationName(
  presentation: Presentation,
  name: string,
): Presentation {
  return {
    ...presentation,
    name,
  };
}

function savePresentation(presentation: Presentation): string {
  return JSON.stringify(presentation, null, 2);
}

function loadPresentation(json: string): Presentation {
  return JSON.parse(json) as Presentation;
}

export {
  createPresentation,
  updatePresentationName,
  savePresentation,
  loadPresentation,
};