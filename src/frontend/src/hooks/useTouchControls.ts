import { useState, useCallback } from 'react';

export interface TouchControls {
  moveLeft: boolean;
  moveRight: boolean;
  moveUp: boolean;
  moveDown: boolean;
}

export function useTouchControls() {
  const [controls, setControls] = useState<TouchControls>({
    moveLeft: false,
    moveRight: false,
    moveUp: false,
    moveDown: false,
  });

  const setMoveLeft = useCallback((active: boolean) => {
    setControls((prev) => ({ ...prev, moveLeft: active }));
  }, []);

  const setMoveRight = useCallback((active: boolean) => {
    setControls((prev) => ({ ...prev, moveRight: active }));
  }, []);

  const setJump = useCallback((active: boolean) => {
    setControls((prev) => ({ ...prev, moveUp: active, moveDown: active }));
  }, []);

  return {
    controls,
    setMoveLeft,
    setMoveRight,
    setJump,
  };
}
