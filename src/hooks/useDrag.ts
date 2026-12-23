import { useRef } from 'react';
import { useDispatch } from 'react-redux';
import { commitTransient, moveObjectsTransient } from '../store/slices/presentationSlice';
import { pushHistory } from '../store/slices/historySlice';
import type { SlideObject } from '../types/objects';
import type { RootState } from '../store/index';
import { store } from '../store/index';

interface DragState {
  startX: number;
  startY: number;
  startPositions: Record<string, { x: number; y: number }>;
}

export function useDrag(slideId: string) {
  const dispatch = useDispatch();
  const dragState = useRef<DragState | null>(null);

  const onMouseDown = (e: React.MouseEvent, selectedIds: string[], slideObjects: SlideObject[]) => {
    e.preventDefault();
    const clickedId = e.currentTarget.getAttribute('data-id') || '';
    const idsToDrag = selectedIds.includes(clickedId) ? selectedIds : [clickedId];

    const startPositions: Record<string, { x: number; y: number }> = {};
    idsToDrag.forEach(id => {
      const obj = slideObjects.find(o => o.id === id);
      if (obj) startPositions[id] = { x: obj.x, y: obj.y };
    });

    dragState.current = { startX: e.clientX, startY: e.clientY, startPositions };

    const state: RootState = store.getState();
    if (state.presentation.presentation) {
      dispatch(pushHistory(state.presentation.presentation));
    }

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!dragState.current) return;
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    const { startPositions } = dragState.current;

    dispatch(moveObjectsTransient({ slideId, dx, dy, startPositions }));
  };

  const handleMouseUp = () => {
    if (!dragState.current) return;
    dragState.current = null;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);

    dispatch(commitTransient());
  };

  return { onMouseDown };
}