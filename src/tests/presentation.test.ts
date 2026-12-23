import { describe, it, expect } from 'vitest';
import type { Presentation } from '../types/presentation.js';
import {
  createPresentation,
  updatePresentationName,
  savePresentation,
  loadPresentation,
} from '../functions/presentation.js';
import { addSlide } from '../functions/slide.js';

describe('createPresentation', () => {
  it('создаёт презентацию с переданным названием', () => {
    const p = createPresentation('Моя презентация');
    expect(p.name).toBe('Моя презентация');
  });

  it('создаёт один слайд по умолчанию', () => {
    const p = createPresentation('Test');
    expect(p.slides.length).toBe(1);
    expect(p.slides[0]?.name).toBe('Слайд 1');
  });

  it('генерирует уникальный id', () => {
    const a = createPresentation('A');
    const b = createPresentation('B');
    expect(a.id).not.toBe(b.id);
  });

  it('создаёт слайд без фона', () => {
    const p = createPresentation('Test');
    expect(p.slides[0]?.background).toEqual({ type: 'none' });
  });
});

describe('updatePresentationName', () => {
  it('меняет название презентации', () => {
    const p = createPresentation('Старое');
    const updated = updatePresentationName(p, 'Новое');
    expect(updated.name).toBe('Новое');
  });

  it('не мутирует исходную презентацию', () => {
    const p = createPresentation('Старое');
    const updated = updatePresentationName(p, 'Новое');
    expect(p.name).toBe('Старое');
    expect(updated).not.toBe(p);
  });
});

describe('savePresentation / loadPresentation', () => {
  it('сериализует и десериализует презентацию', () => {
    const p = createPresentation('Тест');
    const json = savePresentation(p);
    expect(typeof json).toBe('string');

    const loaded = loadPresentation(json);
    expect(loaded).toEqual(p);
  });

  it('возвращает валидный JSON', () => {
    const p = createPresentation('Тест');
    const json = savePresentation(p);
    expect(() => JSON.parse(json)).not.toThrow();
  });
});

describe('addSlide', () => {
  it('добавляет слайд в конец', () => {
    const p = createPresentation('Test');
    const updated = addSlide(p);
    expect(updated.slides.length).toBe(2);
    expect(updated.slides[1]?.name).toBe('Слайд 2');
  });

  it('использует переданное имя', () => {
    const p = createPresentation('Test');
    const updated = addSlide(p, 'Мой слайд');
    expect(updated.slides[1]?.name).toBe('Мой слайд');
  });

  it('не мутирует исходную презентацию', () => {
    const p: Presentation = createPresentation('Test');
    const slidesBefore = p.slides.length;
    addSlide(p);
    expect(p.slides.length).toBe(slidesBefore);
  });
});