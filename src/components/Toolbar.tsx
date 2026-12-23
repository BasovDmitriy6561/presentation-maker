import { useSelector, useDispatch } from 'react-redux';
import { updatePresentationName, addSlide, setPreviewMode } from '../store/slices/presentationSlice';
import { undo, redo, pushHistory } from '../store/slices/historySlice';
import type { RootState } from '../store/index';
import { Button } from './Button';
import { TextInput } from './TextInput';
import { usePdfExport } from '../hooks/usePdfExport';
import styles from './Toolbar.module.css';

export function Toolbar() {
  const dispatch = useDispatch();

  const presentation = useSelector((state: RootState) => state.presentation.presentation);
  const history = useSelector((state: RootState) => state.history);
  const { exportToPdf } = usePdfExport();

  if (!presentation) return null;

  const handleUndo = () => 
  {
    if (history.past.length === 0 || !presentation) return;
    const previous = history.past[history.past.length - 1];
    dispatch(undo({ previous, current: presentation }));
  };

  const handleRedo = () => 
  {
    if (history.future.length === 0 || !presentation) return;
    const next = history.future[0];
    dispatch(redo({ next, current: presentation }));
  };

  return (
    <div className={styles.toolbar}>
      <TextInput
        value={presentation.name}
        onChange={(val) => dispatch(updatePresentationName(val))}
        placeholder="Название презентации"
        className={styles.titleInput}
      />

      <div className={styles.historyButtons}>
        <Button text="↶ Отменить" onClick={handleUndo} disabled={!history.canUndo} />
        <Button text="↷ Повторить" onClick={handleRedo} disabled={!history.canRedo} />
      </div>

      <Button text="+ Добавить слайд" onClick={() => {
        dispatch(pushHistory(presentation));
        dispatch(addSlide({}));
      }} />

      <Button text="Предпросмотр" onClick={() => dispatch(setPreviewMode(true))} />

      <Button text="Экспорт в PDF" onClick={() => exportToPdf(presentation)} />
    </div>
  );
}