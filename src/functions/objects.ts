import type { Slide } from '../types/slide.js';
import type { TextObject, ImageObject } from '../types/objects.js';
import { generateId } from './id.js';

function addTextBox(
  slide: Slide,
  content: string,
  x: number,
  y: number,
  width: number,
  height: number,
  fontFamily: string,
  fontSize: number,
  fontColor: string,
): Slide {
  const newObject: TextObject = {
    id: generateId(),
    type: 'text',
    content,
    x,
    y,
    width,
    height,
    fontFamily,
    fontSize,
    fontColor,
  };
  return {
    ...slide,
    objects: [...slide.objects, newObject],
  };
}

function addImageObject(
  slide: Slide,
  imageUrl: string,
  x: number,
  y: number,
  width: number,
  height: number,
): Slide {
  const newObject: ImageObject = {
    id: generateId(),
    type: 'image',
    imageUrl,
    x,
    y,
    width,
    height,
  };
  return {
    ...slide,
    objects: [...slide.objects, newObject],
  };
}

function removeObject(slide: Slide, objectId: string): Slide {
  return {
    ...slide,
    objects: slide.objects.filter((obj) => obj.id !== objectId),
  };
}

function moveObject(
  slide: Slide,
  objectId: string,
  newX: number,
  newY: number,
): Slide {
  return {
    ...slide,
    objects: slide.objects.map((obj) =>
      obj.id === objectId ? { ...obj, x: newX, y: newY } : obj,
    ),
  };
}

function resizeObject(
  slide: Slide,
  objectId: string,
  newWidth: number,
  newHeight: number,
): Slide {
  return {
    ...slide,
    objects: slide.objects.map((obj) =>
      obj.id === objectId
        ? { ...obj, width: newWidth, height: newHeight }
        : obj,
    ),
  };
}

function updateTextFontFamily(
  slide: Slide,
  objectId: string,
  fontFamily: string,
): Slide {
  return {
    ...slide,
    objects: slide.objects.map((obj) =>
      obj.id === objectId && obj.type === 'text'
        ? { ...obj, fontFamily }
        : obj,
    ),
  };
}

function updateTextFontSize(
  slide: Slide,
  objectId: string,
  fontSize: number,
): Slide {
  return {
    ...slide,
    objects: slide.objects.map((obj) =>
      obj.id === objectId && obj.type === 'text'
        ? { ...obj, fontSize }
        : obj,
    ),
  };
}

function updateTextFontColor(
  slide: Slide,
  objectId: string,
  fontColor: string,
): Slide {
  return {
    ...slide,
    objects: slide.objects.map((obj) =>
      obj.id === objectId && obj.type === 'text'
        ? { ...obj, fontColor }
        : obj,
    ),
  };
}

export {
  addTextBox,
  addImageObject,
  removeObject,
  moveObject,
  resizeObject,
  updateTextFontFamily,
  updateTextFontSize,
  updateTextFontColor,
};