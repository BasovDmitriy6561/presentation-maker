import { useState, useEffect } from 'react';
import type { TextObject } from '../types/objects';
import { Button } from './Button';
import styles from './TextStylePanel.module.css';

interface TextStylePanelProps {
  textObject: TextObject;
  onChangeStyle: (params: { fontFamily?: string; fontSize?: number; fontColor?: string }) => void;
  onPreviewStyle: (params: { fontFamily?: string; fontSize?: number; fontColor?: string }) => void;
}

const FONTS = ['Arial', 'Times New Roman', 'Courier New', 'Georgia', 'Verdana', 'Comic Sans MS'];

export function TextStylePanel({ textObject, onChangeStyle, onPreviewStyle }: TextStylePanelProps) {
  const [fontFamily, setFontFamily] = useState(textObject.fontFamily);
  const [fontSize, setFontSize] = useState(textObject.fontSize);
  const [fontColor, setFontColor] = useState(textObject.fontColor);

  useEffect(() => {
    setFontFamily(textObject.fontFamily);
    setFontSize(textObject.fontSize);
    setFontColor(textObject.fontColor);
  }, [textObject.id]);

  const handleFontChange = (val: string) => {
    setFontFamily(val);
    onChangeStyle({ fontFamily: val });
  };

  const handleSizeChange = (val: number) => {
    const clamped = Math.max(8, Math.min(200, val));
    setFontSize(clamped);
    onPreviewStyle({ fontSize: clamped }); 
  };

  const handleColorChange = (val: string) => {
    setFontColor(val);
    onPreviewStyle({ fontColor: val });
  };

  return (
    <div className={styles.panel}>
      <label className={styles.label}>Шрифт:
        <select value={fontFamily} onChange={(e) => handleFontChange(e.target.value)} className={styles.select}>
          {FONTS.map(font => <option key={font} value={font}>{font}</option>)}
        </select>
      </label>

      <label className={styles.label}>Размер:
        <div className={styles.sizeControl}>
          <Button text="-" onClick={() => handleSizeChange(fontSize - 1)} />
          <input 
            type="number" 
            value={fontSize} 
            onChange={(e) => handleSizeChange(Number(e.target.value))} 
            onBlur={() => onChangeStyle({ fontSize })} 
            className={styles.sizeInput}
          />
          <Button text="+" onClick={() => handleSizeChange(fontSize + 1)} />
        </div>
      </label>

      <label className={styles.label}>Цвет:
        <input 
          type="color" 
          value={fontColor} 
          onChange={(e) => handleColorChange(e.target.value)} 
          onBlur={() => onChangeStyle({ fontColor })} 
        />
      </label>
    </div>
  );
}