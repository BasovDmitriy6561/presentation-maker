import { useRef, useState, useEffect } from 'react';
import type { Slide } from '../types/slide';
import { Button } from './Button';
import { TextInput } from './TextInput';
import styles from './SlideProperties.module.css';

interface SlidePropertiesProps {
  slide: Slide;
  onChangeColor: (color: string) => void;
  onPreviewColor: (color: string) => void; // <-- Новый пропс
  onChangeImage: (base64: string) => void;
  onChangeGradient: (colors: string[], angle: number) => void;
  onClear: () => void;
}

export function SlideProperties({ 
  slide, onChangeColor, onPreviewColor, onChangeImage, onChangeGradient, onClear 
}: SlidePropertiesProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const currentColor = slide.background.type === 'color' ? slide.background.color : '#ffffff';
  
  const [localColor, setLocalColor] = useState(currentColor);

  useEffect(() => { setLocalColor(currentColor); }, [currentColor]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) onChangeImage(event.target.result as string);
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsDataURL(file);
  };

  const handleColorChange = (val: string) => {
    setLocalColor(val);
    onPreviewColor(val); 
  };

  return (
    <div className={styles.panel}>
      <h3 className={styles.title}>Настройки фона</h3>
      
      <div className={styles.row}>
        <label className={styles.label}>
          Цвет:
          <input 
            type="color" 
            value={localColor} 
            onChange={(e) => handleColorChange(e.target.value)} 
            onBlur={() => onChangeColor(localColor)} 
          />
        </label>
        <Button text="Убрать фон" onClick={onClear} />
      </div>

      <div className={styles.row}>
        <Button text="Добавить фоновое изображение" onClick={() => fileInputRef.current?.click()} />
        <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} style={{ display: 'none' }} />
      </div>

      <div className={styles.row}>
        <Button text="Установить градиент" onClick={() => onChangeGradient(['#ff9a9e', '#fecfef'], 45)} />
      </div>
    </div>
  );
}