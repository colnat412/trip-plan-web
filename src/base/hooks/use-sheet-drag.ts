'use client';

import { useRef, type MouseEvent, type PointerEvent, type RefObject } from 'react';

interface SheetDragOptions {
  targetRef: RefObject<HTMLElement | null>;
  onDismiss: () => unknown;
  onExpand?: () => unknown;
  onActivate?: () => unknown;
  disabled?: boolean;
}

/** A handle owns the gesture so scrolling forms and sortable rows stay independent. */
const useSheetDrag = ({ targetRef, onDismiss, onExpand, onActivate = onDismiss, disabled = false }: SheetDragOptions) => {
  const gesture = useRef<{ id: number; start: number; distance: number } | null>(null);
  const suppressClick = useRef(false);
  const reset = () => {
    const target = targetRef.current;
    if (target) target.style.removeProperty('translate');
    gesture.current = null;
  };
  return {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      if (disabled || !event.isPrimary || event.button !== 0) return;
      suppressClick.current = false;
      gesture.current = { id: event.pointerId, start: event.clientY, distance: 0 };
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      const current = gesture.current;
      if (!current || current.id !== event.pointerId) return;
      if (disabled) { reset(); return; }
      const delta = event.clientY - current.start;
      current.distance = onExpand ? delta : Math.max(0, delta);
      if (Math.abs(delta) > 6) suppressClick.current = true;
      const target = targetRef.current;
      if (target) target.style.translate = `0 ${Math.max(-120, Math.min(current.distance, target.clientHeight))}px`;
    },
    onPointerUp: (event: PointerEvent<HTMLElement>) => {
      const current = gesture.current;
      if (!current || current.id !== event.pointerId) return;
      const threshold = Math.min(120, Math.max(64, (targetRef.current?.clientHeight ?? 320) * 0.2));
      const dismiss = current.distance >= threshold;
      const expand = current.distance <= -threshold;
      reset();
      if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
      if (dismiss && !disabled) onDismiss();
      else if (expand && !disabled) onExpand?.();
    },
    onPointerCancel: reset,
    onLostPointerCapture: reset,
    onClick: (event: MouseEvent<HTMLElement>) => {
      if (suppressClick.current && event.detail !== 0) { suppressClick.current = false; event.preventDefault(); return; }
      suppressClick.current = false;
      if (!disabled) onActivate();
    },
  };
};

export default useSheetDrag;
