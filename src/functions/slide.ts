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

function addSlide(
  presentation: Presentation,
  slideName?: string,
): Presentation {
  const name = slideName ?? `Слайд ${presentation.slides.length + 1}`;
  const newSlide = createDefaultSlide(name);
  return {
    ...presentation,
    slides: [...presentation.slides, newSlide],
  };
}

function removeSlides(
  presentation: Presentation,
  slideIds: string[],
): Presentation {
  const slides = presentation.slides.filter(
    (slide) => !slideIds.includes(slide.id),
  );
  
  return {
    ...presentation,
    slides,
  };
}

function moveSlide(
  presentation: Presentation,
  slideId: string,
  newIndex: number,
): Presentation {
  const currentIndex = presentation.slides.findIndex((s) => s.id === slideId);
  if (currentIndex === -1) return presentation;

  const slides = [...presentation.slides];
  const [slide] = slides.splice(currentIndex, 1);
  if (!slide) return presentation;

  const clampedIndex = Math.max(0, Math.min(newIndex, slides.length));
  slides.splice(clampedIndex, 0, slide);

  return {
    ...presentation,
    slides,
  };
}

function duplicateSlide(
  presentation: Presentation,
  slideId: string,
): Presentation {
  const index = presentation.slides.findIndex((s) => s.id === slideId);
  if (index === -1) return presentation;

  const source = presentation.slides[index];
  if (!source) return presentation;

  const copy: Slide = {
    ...source,
    id: generateId(),
    name: `${source.name} (копия)`,
    background: { ...source.background },
    objects: source.objects.map((obj) => ({ ...obj, id: generateId() })),
  };

  const slides = [...presentation.slides];
  slides.splice(index + 1, 0, copy);

  return {
    ...presentation,
    slides,
  };
}

function setSlideBackgroundColor(slide: Slide, color: string): Slide {
  return {
    ...slide,
    background: { type: 'color', color },
  };
}

function setSlideBackgroundImage(slide: Slide, imageUrl: string): Slide {
  return {
    ...slide,
    background: { type: 'image', imageUrl },
  };
}

function setSlideBackgroundGradient(
  slide: Slide,
  colors: string[],
  angle: number = 0,
): Slide {
  return {
    ...slide,
    background: { type: 'gradient', colors, angle },
  };
}

function clearSlideBackground(slide: Slide): Slide {
  return {
    ...slide,
    background: { type: 'none' },
  };
}

export {
  addSlide,
  removeSlides,
  moveSlide,
  duplicateSlide,
  setSlideBackgroundColor,
  setSlideBackgroundImage,
  setSlideBackgroundGradient,
  clearSlideBackground,
};
