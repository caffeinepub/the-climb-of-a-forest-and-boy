import { Button } from '@/components/ui/button';

interface GameOverScreenProps {
  score: number;
  highScore: number;
  onRestart: () => void;
  onMainMenu: () => void;
}

export function GameOverScreen({ score, highScore, onRestart, onMainMenu }: GameOverScreenProps) {
  const isNewHighScore = score > highScore;

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-20 p-4">
      <div className="bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 max-w-2xl w-full text-center space-y-4 sm:space-y-6 shadow-2xl">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
          😢 Oh No!
        </h1>
        
        <p className="text-xl sm:text-2xl md:text-3xl text-white font-semibold">
          You fell down!
        </p>

        <div className="bg-white/90 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 space-y-3 sm:space-y-4">
          <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-700">Your Score:</p>
          <p className="text-4xl sm:text-5xl md:text-6xl font-bold text-orange-600">{score}</p>
          
          {isNewHighScore && score > 0 && (
            <div className="bg-yellow-400 rounded-xl sm:rounded-2xl p-3 sm:p-4">
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-yellow-900">
                🎉 New High Score! 🎉
              </p>
            </div>
          )}
          
          {!isNewHighScore && highScore > 0 && (
            <p className="text-base sm:text-lg md:text-xl text-gray-600">
              Best Score: {highScore}
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <Button
            onClick={onRestart}
            size="lg"
            className="text-lg sm:text-xl md:text-2xl px-8 sm:px-10 md:px-12 py-5 sm:py-6 rounded-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold shadow-xl min-h-[44px] w-full sm:w-auto"
          >
            🔄 Try Again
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
