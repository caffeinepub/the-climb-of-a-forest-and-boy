import { Button } from '@/components/ui/button';

interface WinScreenProps {
  score: number;
  onRestart: () => void;
  onMainMenu: () => void;
}

export function WinScreen({ score, onRestart, onMainMenu }: WinScreenProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-20 p-4">
      <div className="bg-gradient-to-br from-yellow-400 via-orange-400 to-pink-500 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 max-w-2xl w-full text-center space-y-4 sm:space-y-6 shadow-2xl animate-pulse">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white drop-shadow-lg">
          🎉 Amazing! 🎉
        </h1>
        
        <p className="text-2xl sm:text-3xl md:text-4xl text-white font-bold drop-shadow-md">
          You reached the top!
        </p>

        <div className="bg-white/95 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 space-y-3 sm:space-y-4">
          <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-700">Final Score:</p>
          <p className="text-5xl sm:text-6xl md:text-7xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
            {score}
          </p>
          
          <div className="flex justify-center gap-2 text-3xl sm:text-4xl">
            <span>⭐</span>
            <span>⭐</span>
            <span>⭐</span>
          </div>
          
          <p className="text-base sm:text-lg md:text-xl text-gray-600 font-semibold">
            You're a climbing champion!
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <Button
            onClick={onRestart}
            size="lg"
            className="text-lg sm:text-xl md:text-2xl px-8 sm:px-10 md:px-12 py-5 sm:py-6 rounded-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold shadow-xl min-h-[44px] w-full sm:w-auto"
          >
            🔄 Play Again
          </Button>
          
          <Button
            onClick={onMainMenu}
            size="lg"
            variant="outline"
            className="text-lg sm:text-xl md:text-2xl px-8 sm:px-10 md:px-12 py-5 sm:py-6 rounded-full bg-white hover:bg-gray-100 text-gray-700 font-bold shadow-xl min-h-[44px] w-full sm:w-auto"
          >
            🏠 Main Menu
          </Button>
        </div>
      </div>
    </div>
  );
}
