export {
  createPresentation,
  updatePresentationName,
  savePresentation,
  loadPresentation,
} from './presentation.js';

export {
  addSlide,
  removeSlides,
  moveSlide,
  duplicateSlide,
  setSlideBackgroundColor,
  setSlideBackgroundImage,
  setSlideBackgroundGradient,
  clearSlideBackground,
} from './slide.js';

export {
  addTextBox,
  addImageObject,
  removeObject,
  moveObject,
  resizeObject,
  updateTextFontFamily,
  updateTextFontSize,
  updateTextFontColor,
} from './objects.js';

export { generateId } from './id.js';