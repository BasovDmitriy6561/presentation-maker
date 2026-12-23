import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { Slide } from '../types/slide';
import type { TextObject } from '../types/objects';
import type { RootState } from '../store/index';
import { SlidePreview } from './SlidePreview';
import { TextStylePanel } from './TextStylePanel';
import { SlideProperties } from './SlideProperties';
import {
  removeObjects, addNewText, updateTextStyle, previewTextStyle, addNewImage,
  changeBgColor, changeBgImage, changeBgGradient, clearBg,
  setSelectedObjectIds
} from '../store/slices/presentationSlice';
import { pushHistory } from '../store/slices/historySlice';
import { Button } from './Button';
import { useDrag } from '../hooks/useDrag';
import { useResize } from '../hooks/useResize';
import { useImageUpload } from '../hooks/useImageUpload';
import styles from './Workspace.module.css';

interface WorkspaceProps { slide: Slide; }

export function Workspace({ slide }: WorkspaceProps) {
  const dispatch = useDispatch();

  const presentation = useSelector((state: RootState) => state.presentation.presentation);
  const selectedIds = useSelector((state: RootState) => state.presentation.selectedObjectIds);
  const [previewColor, setPreviewColor] = useState<string | null>(null);

  const { onMouseDown } = useDrag(slide.id);
  const { onResizeMouseDown } = useResize(slide.id);

  const { fileInputRef, triggerUpload, handleFileChange } = useImageUpload((base64) => {
    if (presentation) dispatch(pushHistory(presentation));
    dispatch(addNewImage({ slideId: slide.id, imageUrl: base64, x: 200, y: 150, width: 300, height: 200 }));
  });

  useEffect(() => {
    dispatch(setSelectedObjectIds([]));
    setPreviewColor(null);
  }, [slide.id, dispatch]);

  const handleObjectClick = (e: React.MouseEvent, objectId: string) => {
    e.stopPropagation();
    if (e.shiftKey) {
      const newIds = selectedIds.includes(objectId)
        ? selectedIds.filter((id) => id !== objectId)
        : [...selectedIds, objectId];
      dispatch(setSelectedObjectIds(newIds));
    } else {
      dispatch(setSelectedObjectIds([objectId]));
    }
  };

  const handleWorkspaceClick = () => dispatch(setSelectedObjectIds([]));
  const handleMouseDown = (e: React.MouseEvent, id: string) => { onMouseDown(e, selectedIds, slide.objects); };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
        return;
      }

      if (e.key === 'Delete' && selectedIds.length > 0) {
        e.preventDefault();
        if (presentation) dispatch(pushHistory(presentation));
        dispatch(removeObjects({ slideId: slide.id, ids: selectedIds }));
        dispatch(setSelectedObjectIds([]));
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedIds, slide.id, dispatch, presentation]);

  const selectedTextObj = slide.objects.find(obj => selectedIds.includes(obj.id) && obj.type === 'text') as TextObject | undefined;

  return (
    <div className={styles.workspace} style={{ flexDirection: 'row' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', paddingRight: '20px' }}>
        <div className={styles.tools}>
          <Button text="+ Добавить текст" onClick={() => {
            if (presentation) dispatch(pushHistory(presentation));
            dispatch(addNewText({ slideId: slide.id, content: 'Новый текст', x: 50, y: 50, width: 200, height: 40, fontFamily: 'Arial', fontSize: 20, fontColor: '#000000' }));
          }} />
          <Button text="+ Добавить изображение" onClick={triggerUpload} />
          <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} style={{ display: 'none' }} />
        </div>

        <div className={styles.slideContainer} onClick={handleWorkspaceClick}>
          <div className={styles.slideWrapper}>
            <SlidePreview
              slide={slide}
              selectedIds={selectedIds}
              onObjectClick={handleObjectClick}
              onObjectMouseDown={handleMouseDown}
              onResizeMouseDown={onResizeMouseDown}
              isExportable={true}
              overrideBackgroundColor={previewColor}
            />
          </div>
        </div>
      </div>

      <div style={{ width: '320px', backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '8px', borderLeft: '1px solid #ccc' }}>
        {selectedTextObj ? (
          <TextStylePanel
            textObject={selectedTextObj}
            onChangeStyle={(params) => {
              if (presentation) dispatch(pushHistory(presentation));
              dispatch(updateTextStyle({ slideId: slide.id, objectId: selectedTextObj.id, ...params }));
            }}
            onPreviewStyle={(params) => dispatch(previewTextStyle({ slideId: slide.id, objectId: selectedTextObj.id, ...params }))}
          />
        ) : (
          <SlideProperties
            slide={slide}
            onChangeColor={(color) => {
              if (presentation) dispatch(pushHistory(presentation));
              dispatch(changeBgColor({ slideId: slide.id, color }));
              setPreviewColor(null);
            }}
            onPreviewColor={(color) => setPreviewColor(color)}
            onChangeImage={(imageUrl) => {
              if (presentation) dispatch(pushHistory(presentation));
              dispatch(changeBgImage({ slideId: slide.id, imageUrl }));
            }}
            onChangeGradient={(colors, angle) => {
              if (presentation) dispatch(pushHistory(presentation));
              dispatch(changeBgGradient({ slideId: slide.id, colors, angle }));
            }}
            onClear={() => {
              if (presentation) dispatch(pushHistory(presentation));
              dispatch(clearBg({ slideId: slide.id }));
            }}
          />
        )}
      </div>
    </div>
  );
}