import { useState, useEffect } from 'react';
import type { Presentation } from '../types/presentation';
import { SlidePreview } from './SlidePreview';
import { Button } from './Button';
import styles from './PreviewOverlay.module.css';

interface PreviewOverlayProps {
  presentation: Presentation;
  onClose: () => void;
}

export function PreviewOverlay({ presentation, onClose }: PreviewOverlayProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const slide = presentation.slides[currentIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!slide) return null;

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === presentation.slides.length - 1;

  return (
    <div className={styles.overlay}>
      <div className={styles.header}>
        <span className={styles.counter}>{currentIndex + 1} / {presentation.slides.length}</span>
        <Button text="Закрыть (Esc)" onClick={onClose} />
      </div>
      <div className={styles.content}>
        <div className={styles.slideWrapper}>
           <SlidePreview slide={slide} />
        </div>
      </div>
      <div className={styles.footer}>
        <button 
          onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))} 
          disabled={isFirst}
          className={`${styles.navBtn} ${isFirst ? styles.navBtnDisabled : ''}`}
        >
          Назад
        </button>
        <button 
          onClick={() => setCurrentIndex(prev => Math.min(presentation.slides.length - 1, prev + 1))} 
          disabled={isLast}
          className={`${styles.navBtn} ${isLast ? styles.navBtnDisabled : ''}`}
        >
          Далее
        </button>
      </div>
    </div>
  );
}