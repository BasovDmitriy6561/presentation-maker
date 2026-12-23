import { useState } from 'react';
import { useDispatch } from 'react-redux'; 
import type { SlideObject as SlideObjectType } from '../types/objects';
import { updateTextContent } from '../store/slices/presentationSlice'; 
import styles from './SlideObject.module.css';

interface SlideObjectProps { 
  object: SlideObjectType; 
  slideId: string; 
}

export function SlideObject({ object, slideId }: SlideObjectProps) {
  const dispatch = useDispatch(); // <-- Получаем dispatch
  const [isEditing, setIsEditing] = useState(false);

  if (object.type === 'text') {
    const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
      setIsEditing(false);
      const newContent = e.currentTarget.textContent || '';
      if (newContent !== object.content) {
        dispatch(updateTextContent({ slideId, objectId: object.id, content: newContent }));
      }
    };

    return (
      <div
        className={styles.textObject}
        style={{ fontFamily: object.fontFamily, fontSize: object.fontSize, color: object.fontColor }}
        onDoubleClick={(e) => { e.stopPropagation(); setIsEditing(true); }}
        onBlur={handleBlur}
        contentEditable={isEditing}
        suppressContentEditableWarning
      >
        {object.content}
      </div>
    );
  }

  if (object.type === 'image') {
    return <img src={object.imageUrl} alt="Slide content" className={styles.imageObject} />;
  }

  return null;
}