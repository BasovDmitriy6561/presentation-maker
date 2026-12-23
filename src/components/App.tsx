import { createPortal } from 'react-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Toolbar } from './Toolbar';
import { SlideList } from './SlideList';
import { Workspace } from './Workspace';
import { PreviewOverlay } from './PreviewOverlay';
import { SlidePreview } from './SlidePreview';
import { setPreviewMode } from '../store/slices/presentationSlice';
import type { RootState } from '../store/index'; 
import styles from './App.module.css';

export function App() {
  const dispatch = useDispatch();
  
  const presentation = useSelector((state: RootState) => state.presentation.presentation);
  const activeSlideId = useSelector((state: RootState) => state.presentation.activeSlideId);
  const isPreviewMode = useSelector((state: RootState) => state.presentation.isPreviewMode);

  if (!presentation) {
    return <div>Загрузка...</div>;
  }

  const activeSlide = presentation.slides.find((s) => s.id === activeSlideId) || presentation.slides[0];

  if (isPreviewMode) {
    return (
      <PreviewOverlay 
        presentation={presentation} 
        onClose={() => dispatch(setPreviewMode(false))} 
      />
    );
  }

  return (
    <div className={styles.app}>
      <Toolbar />
      <div className={styles.main}>
        <SlideList />
        {activeSlide ? <Workspace slide={activeSlide} /> : <div className={styles.emptyState}>Нет слайдов. Добавьте новый.</div>}
      </div>

      {createPortal(
        <div style={{ position: 'absolute', top: '-9999px', left: '-9999px', opacity: 0, pointerEvents: 'none' }}>
          {presentation.slides.map((slide) => (
            <div key={slide.id} data-pdf-slide-id={slide.id} style={{ width: '800px', height: '450px' }}>
              <SlidePreview slide={slide} isExportable={true} />
            </div>
          ))}
        </div>,
        document.body
      )}
    </div>
  );
}