import { useSelector, useDispatch } from 'react-redux';
import { removeSlides, setActiveSlide } from '../store/slices/presentationSlice';
import type { RootState } from '../store/index'; 
import { SlidePreview } from './SlidePreview';
import styles from './SlideList.module.css';

export function SlideList() {
  const dispatch = useDispatch();
  
  const presentation = useSelector((state: RootState) => state.presentation.presentation);
  const previewData = useSelector((state: RootState) => state.presentation.previewPresentation) || presentation;
  const activeSlideId = useSelector((state: RootState) => state.presentation.activeSlideId);

  if (!previewData) return null;

  const handleContextMenu = (e: React.MouseEvent, slideId: string) => {
    e.preventDefault();
    if (confirm('Удалить этот слайд?')) { 
      dispatch(removeSlides({ slideIds: [slideId] })); 
    }
  };

  return (
    <div className={styles.list}>
      {previewData.slides.map((slide) => {
        const isActive = slide.id === activeSlideId;
        return (
          <div key={slide.id} onClick={() => dispatch(setActiveSlide(slide.id))} onContextMenu={(e) => handleContextMenu(e, slide.id)} className={styles.slideItem}>
            
            <div style={{ width: '200px', height: '112px', overflow: 'hidden', position: 'relative', border: isActive ? '2px solid #3498db' : '1px solid #ccc' }}>
              <div style={{ width: '800px', height: '450px', transform: 'scale(0.25)', transformOrigin: 'top left', position: 'absolute', pointerEvents: 'none' }}>
                <SlidePreview slide={slide} isActive={isActive} />
              </div>
            </div>

            <div className={styles.slideName}>{slide.name}</div>
          </div>
        );
      })}
    </div>
  );
}