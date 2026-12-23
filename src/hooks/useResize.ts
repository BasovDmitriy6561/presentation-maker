import { useRef } from 'react';
import { useDispatch } from 'react-redux';
import { commitTransient, resizeObjectTransient } from '../store/slices/presentationSlice';
import { pushHistory } from '../store/slices/historySlice';
import type { RootState } from '../store/index';
import { store } from '../store/index';

interface ResizeState {
  startX: number;
  startY: number;
  startWidth: number;
  startHeight: number;
  objectId: string;
}

export function useResize(slideId: string) {
  const dispatch = useDispatch();
  const resizeState = useRef<ResizeState | null>(null);

  const onResizeMouseDown = (e: React.MouseEvent, objectId: string, currentWidth: number, currentHeight: number) => {
    e.preventDefault();
    e.stopPropagation();

    resizeState.current = {
      startX: e.clientX,
      startY: e.clientY,
      startWidth: currentWidth,
      startHeight: currentHeight,
      objectId,
    };

    const state: RootState = store.getState();
    if (state.presentation.presentation) {
      dispatch(pushHistory(state.presentation.presentation));
    }

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!resizeState.current) return;

    const { startX, startY, startWidth, startHeight, objectId } = resizeState.current;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    const newWidth = Math.max(30, startWidth + dx);
    const newHeight = Math.max(30, startHeight + dy);

    dispatch(resizeObjectTransient({ slideId, objectId, newWidth, newHeight }));
  };

  const handleMouseUp = () => {
    if (!resizeState.current) return;
    resizeState.current = null;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);

    dispatch(commitTransient());
  };

  return { onResizeMouseDown };
}