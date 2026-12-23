import { configureStore } from '@reduxjs/toolkit';
import presentationReducer from './slices/presentationSlice';
import historyReducer from './slices/historySlice';

export const store = configureStore({
  reducer: {
    presentation: presentationReducer,
    history: historyReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
