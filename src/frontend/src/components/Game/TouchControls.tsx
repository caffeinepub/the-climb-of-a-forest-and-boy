import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowUp } from 'lucide-react';

interface TouchControlsProps {
  onMoveLeft: (active: boolean) => void;
  onMoveRight: (active: boolean) => void;
  onJump: (active: boolean) => void;
}

export function TouchControls({ onMoveLeft, onMoveRight, onJump }: TouchControlsProps) {
  const leftRef = useRef<HTMLButtonElement>(null);
  const rightRef = useRef<HTMLButtonElement>(null);
  const jumpRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleTouchStart = (button: HTMLButtonElement, callback: (active: boolean) => void) => {
      return (e: TouchEvent) => {
        e.preventDefault();
        callback(true);
        button.classList.add('scale-95', 'brightness-90');
      };
    };

    const handleTouchEnd = (button: HTMLButtonElement, callback: (active: boolean) => void) => {
      return (e: TouchEvent) => {
        e.preventDefault();
        callback(false);
        button.classList.remove('scale-95', 'brightness-90');
      };
    };

    const leftButton = leftRef.current;
    const rightButton = rightRef.current;
    const jumpButton = jumpRef.current;

    if (leftButton) {
      const startHandler = handleTouchStart(leftButton, onMoveLeft);
      const endHandler = handleTouchEnd(leftButton, onMoveLeft);
      leftButton.addEventListener('touchstart', startHandler);
      leftButton.addEventListener('touchend', endHandler);
      leftButton.addEventListener('touchcancel', endHandler);
      
      return () => {
        leftButton.removeEventListener('touchstart', startHandler);
        leftButton.removeEventListener('touchend', endHandler);
        leftButton.removeEventListener('touchcancel', endHandler);
      };
    }
  }, [onMoveLeft]);

  useEffect(() => {
    const handleTouchStart = (button: HTMLButtonElement, callback: (active: boolean) => void) => {
      return (e: TouchEvent) => {
        e.preventDefault();
        callback(true);
        button.classList.add('scale-95', 'brightness-90');
      };
    };

    const handleTouchEnd = (button: HTMLButtonElement, callback: (active: boolean) => void) => {
      return (e: TouchEvent) => {
        e.preventDefault();
        callback(false);
        button.classList.remove('scale-95', 'brightness-90');
      };
    };

    const rightButton = rightRef.current;

    if (rightButton) {
      const startHandler = handleTouchStart(rightButton, onMoveRight);
      const endHandler = handleTouchEnd(rightButton, onMoveRight);
      rightButton.addEventListener('touchstart', startHandler);
      rightButton.addEventListener('touchend', endHandler);
      rightButton.addEventListener('touchcancel', endHandler);
      
      return () => {
        rightButton.removeEventListener('touchstart', startHandler);
        rightButton.removeEventListener('touchend', endHandler);
        rightButton.removeEventListener('touchcancel', endHandler);
      };
    }
  }, [onMoveRight]);

  useEffect(() => {
    const handleTouchStart = (button: HTMLButtonElement, callback: (active: boolean) => void) => {
      return (e: TouchEvent) => {
        e.preventDefault();
        callback(true);
        button.classList.add('scale-95', 'brightness-90');
      };
    };

    const handleTouchEnd = (button: HTMLButtonElement, callback: (active: boolean) => void) => {
      return (e: TouchEvent) => {
        e.preventDefault();
        callback(false);
        button.classList.remove('scale-95', 'brightness-90');
      };
    };

    const jumpButton = jumpRef.current;

    if (jumpButton) {
      const startHandler = handleTouchStart(jumpButton, onJump);
      const endHandler = handleTouchEnd(jumpButton, onJump);
      jumpButton.addEventListener('touchstart', startHandler);
      jumpButton.addEventListener('touchend', endHandler);
      jumpButton.addEventListener('touchcancel', endHandler);
      
      return () => {
        jumpButton.removeEventListener('touchstart', startHandler);
        jumpButton.removeEventListener('touchend', endHandler);
        jumpButton.removeEventListener('touchcancel', endHandler);
      };
    }
  }, [onJump]);

  return (
    <div className="absolute bottom-20 sm:bottom-24 left-0 right-0 z-20 pointer-events-none px-4 sm:px-8">
      <div className="max-w-4xl mx-auto flex justify-between items-end">
        {/* Left and Right Controls */}
        <div className="flex gap-3 sm:gap-4 pointer-events-auto">
          <button
            ref={leftRef}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-2xl flex items-center justify-center transition-all active:scale-95 touch-none"
            aria-label="Move Left"
          >
            <ChevronLeft size={40} strokeWidth={3} />
          </button>
          <button
            ref={rightRef}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-2xl flex items-center justify-center transition-all active:scale-95 touch-none"
            aria-label="Move Right"
          >
            <ChevronRight size={40} strokeWidth={3} />
          </button>
        </div>

        {/* Jump Control */}
        <div className="pointer-events-auto">
          <button
            ref={jumpRef}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-green-500 to-green-600 text-white shadow-2xl flex items-center justify-center transition-all active:scale-95 touch-none"
            aria-label="Jump"
          >
            <ArrowUp size={48} strokeWidth={3} />
          </button>
        </div>
      </div>
    </div>
  );
}
