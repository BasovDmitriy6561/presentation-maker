import { describe, it, expect } from 'vitest';
import {
  removeSlides,
  moveSlide,
  duplicateSlide,
  setSlideBackgroundColor,
  setSlideBackgroundImage,
  setSlideBackgroundGradient,
  clearSlideBackground,
  addSlide,
} from '../functions/slide.js';
import { createPresentation } from '../functions/presentation.js';

function makePresentationWithSlides(count: number) {
  let p = createPresentation('Test');
  for (let i = 1; i < count; i++) {
    p = addSlide(p, `Слайд ${i + 1}`);
  }
  return p;
}

describe('removeSlides', () => {
  it('удаляет один слайд', () => {
    const p = makePresentationWithSlides(3);
    const target = p.slides[1]!;
    const updated = removeSlides(p, [target.id]);
    expect(updated.slides.length).toBe(2);
    expect(updated.slides.find((s) => s.id === target.id)).toBeUndefined();
  });

  it('удаляет несколько слайдов', () => {
    const p = makePresentationWithSlides(4);
    const ids = [p.slides[0]!.id, p.slides[2]!.id];
    const updated = removeSlides(p, ids);
    expect(updated.slides.length).toBe(2);
  });

  it('не мутирует исходную презентацию', () => {
    const p = makePresentationWithSlides(3);
    const before = p.slides.length;
    removeSlides(p, [p.slides[0]!.id]);
    expect(p.slides.length).toBe(before);
  });
});

describe('moveSlide', () => {
  it('перемещает слайд в начало', () => {
    const p = makePresentationWithSlides(3);
    const lastId = p.slides[2]!.id;
    const updated = moveSlide(p, lastId, 0);
    expect(updated.slides[0]?.id).toBe(lastId);
  });

  it('перемещает слайд в конец', () => {
    const p = makePresentationWithSlides(3);
    const firstId = p.slides[0]!.id;
    const updated = moveSlide(p, firstId, 2);
    expect(updated.slides[2]?.id).toBe(firstId);
  });

  it('перемещает слайд в середину', () => {
    const p = makePresentationWithSlides(3);
    const firstId = p.slides[0]!.id;
    const updated = moveSlide(p, firstId, 1);
    expect(updated.slides[1]?.id).toBe(firstId);
  });

  it('не мутирует исходную презентацию', () => {
    const p = makePresentationWithSlides(3);
    const orderBefore = p.slides.map((s) => s.id).join(',');
    moveSlide(p, p.slides[0]!.id, 2);
    expect(p.slides.map((s) => s.id).join(',')).toBe(orderBefore);
  });
});

describe('duplicateSlide', () => {
  it('дублирует слайд', () => {
    const p = makePresentationWithSlides(2);
    const updated = duplicateSlide(p, p.slides[0]!.id);
    expect(updated.slides.length).toBe(3);
  });

  it('дубликат имеет новый id', () => {
    const p = makePresentationWithSlides(2);
    const source = p.slides[0]!;
    const updated = duplicateSlide(p, source.id);
    const copy = updated.slides[1]!;
    expect(copy.id).not.toBe(source.id);
  });

  it('дубликат содержит копию имени', () => {
    const p = makePresentationWithSlides(2);
    const source = p.slides[0]!;
    const updated = duplicateSlide(p, source.id);
    const copy = updated.slides[1]!;
    expect(copy.name).toContain(source.name);
  });
});

describe('Фон слайда', () => {
  it('setSlideBackgroundColor — устанавливает цвет', () => {
    const p = makePresentationWithSlides(1);
    const slide = p.slides[0]!;
    const updated = setSlideBackgroundColor(slide, '#ff0000');
    expect(updated.background).toEqual({ type: 'color', color: '#ff0000' });
  });

  it('setSlideBackgroundImage — устанавливает картинку', () => {
    const p = makePresentationWithSlides(1);
    const slide = p.slides[0]!;
    const updated = setSlideBackgroundImage(slide, 'img.png');
    expect(updated.background).toEqual({ type: 'image', imageUrl: 'img.png' });
  });

  it('setSlideBackgroundGradient — устанавливает градиент', () => {
    const p = makePresentationWithSlides(1);
    const slide = p.slides[0]!;
    const updated = setSlideBackgroundGradient(slide, ['#000', '#fff'], 45);
    expect(updated.background).toEqual({
      type: 'gradient',
      colors: ['#000', '#fff'],
      angle: 45,
    });
  });

  it('setSlideBackgroundGradient — angle по умолчанию 0', () => {
    const p = makePresentationWithSlides(1);
    const slide = p.slides[0]!;
    const updated = setSlideBackgroundGradient(slide, ['#000', '#fff']);
    expect(updated.background).toEqual({
      type: 'gradient',
      colors: ['#000', '#fff'],
      angle: 0,
    });
  });

  it('clearSlideBackground — сбрасывает фон', () => {
    const p = makePresentationWithSlides(1);
    const slide = setSlideBackgroundColor(p.slides[0]!, '#000');
    const cleared = clearSlideBackground(slide);
    expect(cleared.background).toEqual({ type: 'none' });
  });

  it('setSlideBackgroundColor не мутирует исходный слайд', () => {
    const p = makePresentationWithSlides(1);
    const slide = p.slides[0]!;
    setSlideBackgroundColor(slide, '#000');
    expect(slide.background).toEqual({ type: 'none' });
  });
});