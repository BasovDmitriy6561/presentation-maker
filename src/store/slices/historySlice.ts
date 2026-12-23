import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Presentation } from '../../types/presentation';

export interface HistoryState {
  past: Presentation[];
  future: Presentation[];
  canUndo: boolean;
  canRedo: boolean;
}

const initialState: HistoryState = {
  past: [],
  future: [],
  canUndo: false,
  canRedo: false,
};

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    pushHistory: (state, action: PayloadAction<Presentation>) => {
      state.past = [...state.past, action.payload];
      state.future = [];
      state.canUndo = true;
      state.canRedo = false;
    },
    undo: {
      reducer: (state, action: PayloadAction<{ previous: Presentation; current: Presentation }>) => {
        if (state.past.length === 0) return;
        state.past = state.past.slice(0, -1);
        state.future = [action.payload.current, ...state.future];
        state.canUndo = state.past.length > 0;
        state.canRedo = true;
      },
      prepare: (payload: { previous: Presentation; current: Presentation }) => ({ payload }),
    },
    redo: {
      reducer: (state, action: PayloadAction<{ next: Presentation; current: Presentation }>) => {
        if (state.future.length === 0) return;
        state.future = state.future.slice(1);
        state.past = [...state.past, action.payload.current];
        state.canUndo = true;
        state.canRedo = state.future.length > 0;
      },
      prepare: (payload: { next: Presentation; current: Presentation }) => ({ payload }),
    },
    clearHistory: (state) => {
      state.past = [];
      state.future = [];
      state.canUndo = false;
      state.canRedo = false;
    },
  },
});

export const { pushHistory, undo, redo, clearHistory } = historySlice.actions;
export default historySlice.reducer;