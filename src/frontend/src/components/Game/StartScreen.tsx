import { Button } from '@/components/ui/button';

interface StartScreenProps {
  onStart: () => void;
  highScore: number;
}

export function StartScreen({ onStart, highScore }: StartScreenProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-sky-300 to-green-300 z-10 overflow-auto">
      <div className="text-center space-y-4 sm:space-y-8 p-4 sm:p-8 max-w-2xl w-full">
        <img 
          src="/assets/generated/game-logo.dim_800x400.png" 
          alt="Forest Climb Adventure"
          className="w-full max-w-xl mx-auto drop-shadow-2xl px-4"
        />
        
        <div className="space-y-3 sm:space-y-4">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white drop-shadow-lg px-2">
            Help the boy climb to the top of the forest!
          </h2>
          
          <div className="bg-white/90 rounded-2xl sm:rounded-3xl p-4 sm:p-6 space-y-2 sm:space-y-3 mx-2">
            <p className="text-lg sm:text-xl md:text-2xl font-semibold text-green-700">How to Play:</p>
            <div className="text-base sm:text-lg md:text-xl text-gray-700 space-y-1 sm:space-y-2">
              <p>🎮 Use controls to move</p>
              <p>🌲 Jump from platform to platform</p>
              <p>⬆️ Climb as high as you can!</p>
            </div>
          </div>

          {highScore > 0 && (
            <div className="bg-yellow-400/90 rounded-2xl sm:rounded-3xl p-3 sm:p-4 mx-2">
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-yellow-900">
                🏆 Your Best: {highScore} points
              </p>
            </div>
          )}
        </div>

        <Button
          onClick={onStart}
          size="lg"
          className="text-xl sm:text-2xl md:text-3xl px-8 sm:px-12 md:px-16 py-6 sm:py-7 md:py-8 rounded-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold shadow-2xl transform hover:scale-105 transition-transform min-h-[44px] min-w-[200px]"
        >
          🚀 Start Adventure!
        </Button>
      </div>
    </div>
  );
}
