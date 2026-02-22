import { useEffect, useState } from 'react';

export interface KeyboardControls {
  moveLeft: boolean;
  moveRight: boolean;
  moveUp: boolean;
  moveDown: boolean;
}

export function useKeyboardControls() {
  const [keys, setKeys] = useState<KeyboardControls>({
    moveLeft: false,
    moveRight: false,
    moveUp: false,
    moveDown: false,
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key.toLowerCase()) {
        case 'arrowleft':
        case 'a':
          setKeys((prev) => ({ ...prev, moveLeft: true }));
          e.preventDefault();
          break;
        case 'arrowright':
        case 'd':
          setKeys((prev) => ({ ...prev, moveRight: true }));
          e.preventDefault();
          break;
        case 'arrowup':
        case 'w':
          setKeys((prev) => ({ ...prev, moveUp: true }));
          e.preventDefault();
          break;
        case 'arrowdown':
        case 's':
          setKeys((prev) => ({ ...prev, moveDown: true }));
          e.preventDefault();
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.key.toLowerCase()) {
        case 'arrowleft':
        case 'a':
          setKeys((prev) => ({ ...prev, moveLeft: false }));
          break;
        case 'arrowright':
        case 'd':
          setKeys((prev) => ({ ...prev, moveRight: false }));
          break;
        case 'arrowup':
        case 'w':
          setKeys((prev) => ({ ...prev, moveUp: false }));
          break;
        case 'arrowdown':
        case 's':
          setKeys((prev) => ({ ...prev, moveDown: false }));
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  return keys;
}
