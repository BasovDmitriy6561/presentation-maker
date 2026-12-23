import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Presentation } from '../../types/presentation';
import type { Slide } from '../../types/slide';
import type { SlideObject } from '../../types/objects';

import {
  updatePresentationName as updateNameFn,
} from '../../functions/presentation';
import {
  addSlide as addSlideFn,
  removeSlides as removeSlidesFn,
  moveSlide as moveSlideFn,
  duplicateSlide as duplicateSlideFn,
  setSlideBackgroundColor as setBgColorFn,
  setSlideBackgroundImage as setBgImageFn,
  setSlideBackgroundGradient as setBgGradientFn,
  clearSlideBackground as clearBgFn,
} from '../../functions/slide';
import {
  addTextBox as addTextBoxFn,
  addImageObject as addImageObjFn,
  removeObject as removeObjFn,
  updateTextFontFamily as updateFontFamilyFn,
  updateTextFontSize as updateFontSizeFn,
  updateTextFontColor as updateFontColorFn,
} from '../../functions/objects';

import { undo as undoHistory, redo as redoHistory } from './historySlice';

export interface PresentationState {
  presentation: Presentation | null;
  previewPresentation: Presentation | null;
  activeSlideId: string | null;
  selectedObjectIds: string[];
  canUndo: boolean;
  canRedo: boolean;
  isPreviewMode: boolean;
}

const initialState: PresentationState = {
  presentation: null,
  previewPresentation: null,
  activeSlideId: null,
  selectedObjectIds: [],
  canUndo: false,
  canRedo: false,
  isPreviewMode: false,
};

function updateSlideInPresentation(presentation: Presentation, updatedSlide: Slide): Presentation {
  return { ...presentation, slides: presentation.slides.map((s) => (s.id === updatedSlide.id ? updatedSlide : s)) };
}

const presentationSlice = createSlice({
  name: 'presentation',
  initialState,
  reducers: {
    setPresentation: (state, action: PayloadAction<Presentation>) => {
      state.presentation = action.payload;
      state.previewPresentation = action.payload;
      state.activeSlideId = action.payload.slides[0]?.id ?? null;
      state.selectedObjectIds = [];
      state.canUndo = false;
      state.canRedo = false;
    },
    setActiveSlide: (state, action: PayloadAction<string>) => {
      state.activeSlideId = action.payload;
      state.selectedObjectIds = [];
    },
    toggleSelectObject: (state, action: PayloadAction<string>) => {
      const index = state.selectedObjectIds.indexOf(action.payload);
      if (index === -1) state.selectedObjectIds.push(action.payload);
      else state.selectedObjectIds.splice(index, 1);
    },
    setSelectedObjectIds: (state, action: PayloadAction<string[]>) => {
      state.selectedObjectIds = action.payload;
    },
    clearSelection: (state) => {
      state.selectedObjectIds = [];
    },
    setCanUndo: (state, action: PayloadAction<boolean>) => { state.canUndo = action.payload; },
    setCanRedo: (state, action: PayloadAction<boolean>) => { state.canRedo = action.payload; },
    setPreviewMode: (state, action: PayloadAction<boolean>) => { state.isPreviewMode = action.payload; },
    commitTransient: (state) => {
      if (!state.presentation) return;
      state.previewPresentation = state.presentation;
    },

    updatePresentationName: (state, action: PayloadAction<string>) => {
      if (!state.presentation) return;
      state.presentation = updateNameFn(state.presentation, action.payload);
      state.previewPresentation = state.presentation;
    },
    addSlide: (state, action: PayloadAction<{ slideName?: string }>) => {
      if (!state.presentation) return;
      state.presentation = addSlideFn(state.presentation, action.payload.slideName);
      state.previewPresentation = state.presentation;
    },
    removeSlides: (state, action: PayloadAction<{ slideIds: string[] }>) => {
      if (!state.presentation) return;
      state.presentation = removeSlidesFn(state.presentation, action.payload.slideIds);
      state.previewPresentation = state.presentation;
      if (state.activeSlideId && action.payload.slideIds.includes(state.activeSlideId)) {
        state.activeSlideId = state.presentation.slides[0]?.id ?? null;
      }
    },
    moveSlide: (state, action: PayloadAction<{ slideId: string; newIndex: number }>) => {
      if (!state.presentation) return;
      state.presentation = moveSlideFn(state.presentation, action.payload.slideId, action.payload.newIndex);
      state.previewPresentation = state.presentation;
    },
    duplicateSlide: (state, action: PayloadAction<{ slideId: string }>) => {
      if (!state.presentation) return;
      state.presentation = duplicateSlideFn(state.presentation, action.payload.slideId);
      state.previewPresentation = state.presentation;
    },

    changeBgColor: (state, action: PayloadAction<{ slideId: string; color: string }>) => {
      if (!state.presentation) return;
      const slide = state.presentation.slides.find((s) => s.id === action.payload.slideId);
      if (!slide) return;
      state.presentation = updateSlideInPresentation(state.presentation, setBgColorFn(slide, action.payload.color));
      state.previewPresentation = state.presentation;
    },
    previewBgColor: (state, action: PayloadAction<{ slideId: string; color: string }>) => {
      if (!state.presentation) return;
      const slide = state.presentation.slides.find((s) => s.id === action.payload.slideId);
      if (!slide) return;
      state.presentation = updateSlideInPresentation(state.presentation, setBgColorFn(slide, action.payload.color));
    },
    changeBgImage: (state, action: PayloadAction<{ slideId: string; imageUrl: string }>) => {
      if (!state.presentation) return;
      const slide = state.presentation.slides.find((s) => s.id === action.payload.slideId);
      if (!slide) return;
      state.presentation = updateSlideInPresentation(state.presentation, setBgImageFn(slide, action.payload.imageUrl));
      state.previewPresentation = state.presentation;
    },
    changeBgGradient: (state, action: PayloadAction<{ slideId: string; colors: string[]; angle: number }>) => {
      if (!state.presentation) return;
      const slide = state.presentation.slides.find((s) => s.id === action.payload.slideId);
      if (!slide) return;
      state.presentation = updateSlideInPresentation(state.presentation, setBgGradientFn(slide, action.payload.colors, action.payload.angle));
      state.previewPresentation = state.presentation;
    },
    clearBg: (state, action: PayloadAction<{ slideId: string }>) => {
      if (!state.presentation) return;
      const slide = state.presentation.slides.find((s) => s.id === action.payload.slideId);
      if (!slide) return;
      state.presentation = updateSlideInPresentation(state.presentation, clearBgFn(slide));
      state.previewPresentation = state.presentation;
    },

    addNewText: (state, action: PayloadAction<{ slideId: string; content: string; x: number; y: number; width: number; height: number; fontFamily: string; fontSize: number; fontColor: string }>) => {
      if (!state.presentation) return;
      const { slideId, ...rest } = action.payload;
      const slide = state.presentation.slides.find((s) => s.id === slideId);
      if (!slide) return;
      state.presentation = updateSlideInPresentation(state.presentation, addTextBoxFn(slide, rest.content, rest.x, rest.y, rest.width, rest.height, rest.fontFamily, rest.fontSize, rest.fontColor));
      state.previewPresentation = state.presentation;
    },
    addNewImage: (state, action: PayloadAction<{ slideId: string; imageUrl: string; x: number; y: number; width: number; height: number }>) => {
      if (!state.presentation) return;
      const { slideId, ...rest } = action.payload;
      const slide = state.presentation.slides.find((s) => s.id === slideId);
      if (!slide) return;
      state.presentation = updateSlideInPresentation(state.presentation, addImageObjFn(slide, rest.imageUrl, rest.x, rest.y, rest.width, rest.height));
      state.previewPresentation = state.presentation;
    },
    updateTextStyle: (state, action: PayloadAction<{ slideId: string; objectId: string; fontFamily?: string; fontSize?: number; fontColor?: string }>) => {
      if (!state.presentation) return;
      const { slideId, objectId, fontFamily, fontSize, fontColor } = action.payload;
      const slide = state.presentation.slides.find((s) => s.id === slideId);
      if (!slide) return;
      let updatedSlide = slide;
      if (fontFamily !== undefined) updatedSlide = updateFontFamilyFn(updatedSlide, objectId, fontFamily);
      if (fontSize !== undefined) updatedSlide = updateFontSizeFn(updatedSlide, objectId, fontSize);
      if (fontColor !== undefined) updatedSlide = updateFontColorFn(updatedSlide, objectId, fontColor);
      state.presentation = updateSlideInPresentation(state.presentation, updatedSlide);
      state.previewPresentation = state.presentation;
    },
    previewTextStyle: (state, action: PayloadAction<{ slideId: string; objectId: string; fontFamily?: string; fontSize?: number; fontColor?: string }>) => {
      if (!state.presentation) return;
      const { slideId, objectId, fontFamily, fontSize, fontColor } = action.payload;
      const slide = state.presentation.slides.find((s) => s.id === slideId);
      if (!slide) return;
      let updatedSlide = slide;
      if (fontFamily !== undefined) updatedSlide = updateFontFamilyFn(updatedSlide, objectId, fontFamily);
      if (fontSize !== undefined) updatedSlide = updateFontSizeFn(updatedSlide, objectId, fontSize);
      if (fontColor !== undefined) updatedSlide = updateFontColorFn(updatedSlide, objectId, fontColor);
      state.presentation = updateSlideInPresentation(state.presentation, updatedSlide);
    },
    updateTextContent: (state, action: PayloadAction<{ slideId: string; objectId: string; content: string }>) => {
      if (!state.presentation) return;
      const { slideId, objectId, content } = action.payload;
      const slide = state.presentation.slides.find((s) => s.id === slideId);
      if (!slide) return;
      const updatedSlide: Slide = {
        ...slide,
        objects: slide.objects.map((o) => (o.id === objectId && o.type === 'text' ? { ...o, content } : o)),
      };
      state.presentation = updateSlideInPresentation(state.presentation, updatedSlide);
      state.previewPresentation = state.presentation;
    },
    removeObjects: (state, action: PayloadAction<{ slideId: string; ids: string[] }>) => {
      if (!state.presentation) return;
      const { slideId, ids } = action.payload;
      const slide = state.presentation.slides.find((s) => s.id === slideId);
      if (!slide) return;
      let updatedSlide = slide;
      ids.forEach((id) => { updatedSlide = removeObjFn(updatedSlide, id); });
      state.presentation = updateSlideInPresentation(state.presentation, updatedSlide);
      state.previewPresentation = state.presentation;
    },
    moveObjectsTransient: (state, action: PayloadAction<{ slideId: string; dx: number; dy: number; startPositions: Record<string, { x: number; y: number }> }>) => {
      if (!state.presentation) return;
      const { slideId, dx, dy, startPositions } = action.payload;
      const slide = state.presentation.slides.find((s) => s.id === slideId);
      if (!slide) return;
      const updatedObjects = slide.objects.map((obj) => {
        const startPos = startPositions[obj.id];
        return startPos ? { ...obj, x: startPos.x + dx, y: startPos.y + dy } : obj;
      });
      state.presentation = { ...state.presentation, slides: state.presentation.slides.map((s) => (s.id === slideId ? { ...s, objects: updatedObjects } : s)) };
    },
    resizeObjectTransient: (state, action: PayloadAction<{ slideId: string; objectId: string; newWidth: number; newHeight: number }>) => {
      if (!state.presentation) return;
      const { slideId, objectId, newWidth, newHeight } = action.payload;
      const slide = state.presentation.slides.find((s) => s.id === slideId);
      if (!slide) return;
      const updatedObjects = slide.objects.map((obj) => (obj.id === objectId ? { ...obj, width: newWidth, height: newHeight } : obj));
      state.presentation = { ...state.presentation, slides: state.presentation.slides.map((s) => (s.id === slideId ? { ...s, objects: updatedObjects } : s)) };
    },
  },
  extraReducers: (builder) => {
  builder.addCase(undoHistory, (state, action) => {
    state.presentation = action.payload.previous;
    state.previewPresentation = action.payload.previous;
    });
  builder.addCase(redoHistory, (state, action) => {
    state.presentation = action.payload.next;
    state.previewPresentation = action.payload.next;
    });
  },
});

export const {
  setPresentation, setActiveSlide, toggleSelectObject, setSelectedObjectIds, clearSelection,
  setCanUndo, setCanRedo, setPreviewMode,
  commitTransient,
  updatePresentationName, addSlide, removeSlides, moveSlide, duplicateSlide,
  changeBgColor, previewBgColor, changeBgImage, changeBgGradient, clearBg,
  addNewText, addNewImage, updateTextStyle, previewTextStyle, updateTextContent,
  removeObjects, moveObjectsTransient, resizeObjectTransient,
} = presentationSlice.actions;

export default presentationSlice.reducer;
