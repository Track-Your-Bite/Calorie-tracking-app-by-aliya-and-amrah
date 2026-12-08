import { useEffect, useRef, useState } from 'react';

export function useSheetSwipeDismiss(onClose) {
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({ active: false, startY: 0, startTime: 0 });
  const cleanupRef = useRef(null);

  useEffect(() => () => cleanupRef.current?.(), []);

  const handlePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    if (e.target.closest('button, input, a')) return;
    cleanupRef.current?.();
    const startY = e.clientY;
    dragRef.current = { active: true, startY, startTime: performance.now() };
    setIsDragging(true);

    const handleMove = (mv) => {
      if (!dragRef.current.active) return;
      const delta = Math.max(0, mv.clientY - dragRef.current.startY);
      setDragY(delta);
    };

    const cleanup = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleEnd);
      window.removeEventListener('pointercancel', handleEnd);
      cleanupRef.current = null;
    };

    const handleEnd = (endEvt) => {
      if (!dragRef.current.active) return;
      dragRef.current.active = false;
      cleanup();
      const delta = Math.max(0, (endEvt.clientY ?? startY) - startY);
      const elapsed = Math.max(1, performance.now() - dragRef.current.startTime);
      const velocity = delta / elapsed;
      setIsDragging(false);
      setDragY(0);
      if (endEvt.type === 'pointerup' && (delta > 85 || (delta > 32 && velocity > 0.45))) {
        onClose?.();
      }
    };

    cleanupRef.current = cleanup;
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleEnd);
    window.addEventListener('pointercancel', handleEnd);
  };

  const backdropStyle =
    dragY > 0 ? { opacity: Math.max(0.25, 1 - dragY / 320) } : undefined;
  const panelStyle =
    dragY > 0
      ? {
          transform: `translate3d(0, ${dragY}px, 0)`,
          transition: isDragging ? 'none' : undefined,
        }
      : undefined;

  return { handlePointerDown, backdropStyle, panelStyle };
}
