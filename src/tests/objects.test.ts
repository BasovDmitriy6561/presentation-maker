import { describe, it, expect } from 'vitest';
import {
  addTextBox,
  addImageObject,
  removeObject,
  moveObject,
  resizeObject,
  updateTextFontFamily,
  updateTextFontSize,
  updateTextFontColor,
} from '../functions/objects.js';
import { createPresentation } from '../functions/presentation.js';
import type { Slide } from '../types/slide.js';

function makeSlide(): Slide {
  return createPresentation('Test').slides[0]!;
}

describe('addTextBox', () => {
  it('добавляет текстовый объект', () => {
    const slide = makeSlide();
    const updated = addTextBox(slide, 'Привет', 10, 20, 100, 50, 'Arial', 16, '#000');
    expect(updated.objects.length).toBe(1);
    const obj = updated.objects[0]!;
    expect(obj.type).toBe('text');
    if (obj.type === 'text') {
      expect(obj.content).toBe('Привет');
      expect(obj.fontFamily).toBe('Arial');
      expect(obj.fontSize).toBe(16);
      expect(obj.fontColor).toBe('#000');
    }
  });

  it('не мутирует исходный слайд', () => {
    const slide = makeSlide();
    addTextBox(slide, 'A', 0, 0, 10, 10, 'Arial', 12, '#000');
    expect(slide.objects.length).toBe(0);
  });
});

describe('addImageObject', () => {
  it('добавляет изображение', () => {
    const slide = makeSlide();
    const updated = addImageObject(slide, 'img.png', 5, 5, 200, 100);
    expect(updated.objects.length).toBe(1);
    const obj = updated.objects[0]!;
    expect(obj.type).toBe('image');
    if (obj.type === 'image') {
      expect(obj.imageUrl).toBe('img.png');
      expect(obj.width).toBe(200);
    }
  });

  it('не мутирует исходный слайд', () => {
    const slide = makeSlide();
    addImageObject(slide, 'img.png', 0, 0, 10, 10);
    expect(slide.objects.length).toBe(0);
  });
});

describe('moveObject', () => {
  it('перемещает объект', () => {
    const slide = makeSlide();
    const withText = addTextBox(slide, 'A', 0, 0, 10, 10, 'Arial', 12, '#000');
    const id = withText.objects[0]!.id;
    const moved = moveObject(withText, id, 100, 200);
    expect(moved.objects[0]!.x).toBe(100);
    expect(moved.objects[0]!.y).toBe(200);
  });

  it('не мутирует исходный слайд', () => {
    const slide = makeSlide();
    const withText = addTextBox(slide, 'A', 0, 0, 10, 10, 'Arial', 12, '#000');
    const id = withText.objects[0]!.id;
    moveObject(withText, id, 100, 200);
    expect(withText.objects[0]!.x).toBe(0);
  });
});

describe('resizeObject', () => {
  it('изменяет размеры объекта', () => {
    const slide = makeSlide();
    const withText = addTextBox(slide, 'A', 0, 0, 10, 10, 'Arial', 12, '#000');
    const id = withText.objects[0]!.id;
    const resized = resizeObject(withText, id, 500, 300);
    expect(resized.objects[0]!.width).toBe(500);
    expect(resized.objects[0]!.height).toBe(300);
  });

  it('не мутирует исходный слайд', () => {
    const slide = makeSlide();
    const withText = addTextBox(slide, 'A', 0, 0, 10, 10, 'Arial', 12, '#000');
    const id = withText.objects[0]!.id;
    resizeObject(withText, id, 500, 300);
    expect(withText.objects[0]!.width).toBe(10);
  });
});

describe('Стили текста (разбито на 3 функции)', () => {
  it('updateTextFontFamily — меняет шрифт', () => {
    const slide = makeSlide();
    const withText = addTextBox(slide, 'A', 0, 0, 10, 10, 'Arial', 12, '#000');
    const id = withText.objects[0]!.id;
    const updated = updateTextFontFamily(withText, id, 'Times');
    const obj = updated.objects[0]!;
    if (obj.type === 'text') expect(obj.fontFamily).toBe('Times');
  });

  it('updateTextFontSize — меняет размер', () => {
    const slide = makeSlide();
    const withText = addTextBox(slide, 'A', 0, 0, 10, 10, 'Arial', 12, '#000');
    const id = withText.objects[0]!.id;
    const updated = updateTextFontSize(withText, id, 20);
    const obj = updated.objects[0]!;
    if (obj.type === 'text') expect(obj.fontSize).toBe(20);
  });

  it('updateTextFontColor — меняет цвет', () => {
    const slide = makeSlide();
    const withText = addTextBox(slide, 'A', 0, 0, 10, 10, 'Arial', 12, '#000');
    const id = withText.objects[0]!.id;
    const updated = updateTextFontColor(withText, id, '#fff');
    const obj = updated.objects[0]!;
    if (obj.type === 'text') expect(obj.fontColor).toBe('#fff');
  });

  it('не трогает объекты других типов', () => {
    const slide = makeSlide();
    const withImage = addImageObject(slide, 'img.png', 0, 0, 10, 10);
    const id = withImage.objects[0]!.id;
    const updated = updateTextFontFamily(withImage, id, 'Times');
    const obj = updated.objects[0]!;
    expect(obj.type).toBe('image');
  });

  it('не мутирует исходный слайд', () => {
    const slide = makeSlide();
    const withText = addTextBox(slide, 'A', 0, 0, 10, 10, 'Arial', 12, '#000');
    const id = withText.objects[0]!.id;
    updateTextFontFamily(withText, id, 'Times');
    const obj = withText.objects[0]!;
    if (obj.type === 'text') expect(obj.fontFamily).toBe('Arial');
  });
});

describe('removeObject', () => {
  it('удаляет объект по id', () => {
    const slide = makeSlide();
    const withText = addTextBox(slide, 'A', 0, 0, 10, 10, 'Arial', 12, '#000');
    const id = withText.objects[0]!.id;
    const removed = removeObject(withText, id);
    expect(removed.objects.length).toBe(0);
  });

  it('не мутирует исходный слайд', () => {
    const slide = makeSlide();
    const withText = addTextBox(slide, 'A', 0, 0, 10, 10, 'Arial', 12, '#000');
    const id = withText.objects[0]!.id;
    removeObject(withText, id);
    expect(withText.objects.length).toBe(1);
  });
});