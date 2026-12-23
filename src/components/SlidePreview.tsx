import type { Slide } from '../types/slide';
import { SlideObject } from './SlideObject';
import styles from './SlidePreview.module.css';

interface SlidePreviewProps {
  slide: Slide;
  isActive?: boolean;
  selectedIds?: string[];
  onObjectClick?: (e: React.MouseEvent, id: string) => void;
  onObjectMouseDown?: (e: React.MouseEvent, id: string) => void;
  onResizeMouseDown?: (e: React.MouseEvent, id: string, w: number, h: number) => void;
  isExportable?: boolean;
  overrideBackgroundColor?: string | null;
}

export function SlidePreview({ 
  slide, isActive, selectedIds = [], onObjectClick, onObjectMouseDown, onResizeMouseDown, isExportable = false, overrideBackgroundColor = null
}: SlidePreviewProps) {
  
  let backgroundStyle: React.CSSProperties = {};
  if (overrideBackgroundColor) {
    backgroundStyle = { backgroundColor: overrideBackgroundColor };
  } else if (slide.background.type === 'color') {
    backgroundStyle = { backgroundColor: slide.background.color };
  } else if (slide.background.type === 'image') {
    backgroundStyle = { backgroundImage: `url(${slide.background.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' };
  } else if (slide.background.type === 'gradient') {
    backgroundStyle = { background: `linear-gradient(${slide.background.angle}deg, ${slide.background.colors.join(', ')})` };
  } else {
    backgroundStyle = { backgroundColor: '#ffffff' };
  }

  return (
    <div className={`${styles.slide} ${isActive ? styles.slideActive : ''}`} style={backgroundStyle} {...(isExportable ? { 'data-slide-id': slide.id } : {})}>
      {slide.objects.map((obj) => {
        const isSelected = selectedIds.includes(obj.id);
        return (
          <div 
            key={obj.id} 
            data-id={obj.id}
            onClick={(e) => onObjectClick?.(e, obj.id)}
            onMouseDown={(e) => {
              if (obj.type === 'text' && e.target instanceof HTMLElement && e.target.isContentEditable) {
                e.stopPropagation();
                return;
              }
              onObjectMouseDown?.(e, obj.id);
            }}
            style={{ 
              position: 'absolute', 
              left: obj.x, top: obj.y, width: obj.width, height: obj.height,
              border: isSelected ? '2px solid #3498db' : '2px solid transparent',
              boxSizing: 'border-box',
              cursor: 'move',
            }}
          >
             <SlideObject object={obj} slideId={slide.id} />
             {isSelected && (
               <div 
                 onMouseDown={(e) => { e.stopPropagation(); onResizeMouseDown?.(e, obj.id, obj.width, obj.height); }}
                 style={{ position: 'absolute', right: -7, bottom: -7, width: 12, height: 12, backgroundColor: '#3498db', border: '1px solid #fff', cursor: 'nwse-resize' }}
               />
             )}
          </div>
        );
      })}
    </div>
  );
}
