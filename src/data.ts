import type { Presentation } from './types/presentation.js';
import { createPresentation } from './functions/presentation.js';
import { addSlide, setSlideBackgroundColor } from './functions/slide.js';
import { addTextBox } from './functions/objects.js';

function createTestPresentation(): Presentation {
  let presentation = createPresentation('Тестовая презентация');

  let slide1 = presentation.slides[0]!;
  slide1 = setSlideBackgroundColor(slide1, '#f0f0f0');
  slide1 = addTextBox(slide1, 'Добро пожаловать!', 50, 50, 400, 60, 'Arial', 32, '#333333');
  slide1 = addTextBox(slide1, 'Лабораторная работа #2', 50, 120, 400, 40, 'Arial', 20, '#666666');

  presentation = addSlide(presentation, 'Список');
  let slide2 = presentation.slides[1]!;
  slide2 = setSlideBackgroundColor(slide2, '#ffffff');
  slide2 = addTextBox(slide2, 'Список задач:', 50, 50, 300, 40, 'Arial', 24, '#000000');
  slide2 = addTextBox(slide2, '1. Разработать интерфейс', 50, 100, 300, 30, 'Arial', 18, '#333333');
  slide2 = addTextBox(slide2, '2. Добавить интерактивность', 50, 140, 300, 30, 'Arial', 18, '#333333');
  slide2 = addTextBox(slide2, '3. Выделить общие компоненты', 50, 180, 300, 30, 'Arial', 18, '#333333');

  presentation = addSlide(presentation, 'Итоги');
  let slide3 = presentation.slides[2]!;
  slide3 = setSlideBackgroundColor(slide3, '#e8f5e9');
  slide3 = addTextBox(slide3, 'Итоги работы:', 50, 50, 300, 40, 'Arial', 24, '#2e7d32');
  slide3 = addTextBox(slide3, 'Готово!', 50, 120, 200, 60, 'Arial', 36, '#4caf50');

  const updatedSlides = [slide1, slide2, slide3];
  
  return {
    ...presentation,
    slides: updatedSlides,
  };
}

export { createTestPresentation };