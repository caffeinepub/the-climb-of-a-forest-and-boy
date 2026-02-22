import { KeyboardControls } from '../../hooks/useKeyboardControls';
import { TouchControls } from '../../hooks/useTouchControls';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

interface ControlsIndicatorProps {
  keyboardControls: KeyboardControls;
  touchControls: TouchControls;
}

export function ControlsIndicator({ keyboardControls, touchControls }: ControlsIndicatorProps) {
  const { isTouch } = useDeviceCapabilities();

  // Merge controls for display
  const controls = {
    moveLeft: keyboardControls.moveLeft || touchControls.moveLeft,
    moveRight: keyboardControls.moveRight || touchControls.moveRight,
    moveUp: keyboardControls.moveUp || touchControls.moveUp,
    moveDown: keyboardControls.moveDown || touchControls.moveDown,
  };

  return (
    <div className="absolute bottom-4 left-4 z-10 pointer-events-none hidden sm:block">
      <div className="bg-white/90 rounded-2xl sm:rounded-3xl p-3 sm:p-4 md:p-6 shadow-xl">
        <p className="text-sm sm:text-base md:text-lg font-bold text-gray-700 mb-2 sm:mb-3">
          {isTouch ? 'Touch Controls:' : 'Keyboard:'}
        </p>
        {isTouch ? (
          <div className="text-xs sm:text-sm md:text-base text-gray-600 space-y-1">
            <p>👆 Tap buttons to move</p>
            <p>🟢 Green = Jump</p>
            <p>🔵 Blue = Left/Right</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-1 sm:gap-2">
            <div className="col-start-2">
              <KeyButton active={controls.moveUp} label="↑" />
            </div>
            <div className="col-start-1">
              <KeyButton active={controls.moveLeft} label="←" />
            </div>
            <div className="col-start-2">
              <KeyButton active={controls.moveDown} label="↓" />
            </div>
            <div className="col-start-3 row-start-2">
              <KeyButton active={controls.moveRight} label="→" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function KeyButton({ active, label }: { active: boolean; label: string }) {
  return (
    <div
      className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl flex items-center justify-center text-lg sm:text-xl md:text-2xl font-bold transition-all ${
        active
          ? 'bg-gradient-to-br from-green-400 to-green-600 text-white scale-110 shadow-lg'
          : 'bg-gray-200 text-gray-600'
      }`}
    >
      {label}
    </div>
  );
}
