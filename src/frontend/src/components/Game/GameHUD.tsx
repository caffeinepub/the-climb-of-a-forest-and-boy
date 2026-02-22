import { Progress } from '@/components/ui/progress';

interface GameHUDProps {
  score: number;
  progress: number;
}

export function GameHUD({ score, progress }: GameHUDProps) {
  return (
    <div className="absolute top-0 left-0 right-0 p-3 sm:p-4 md:p-6 z-10 pointer-events-none">
      <div className="max-w-4xl mx-auto space-y-2 sm:space-y-3 md:space-y-4">
        {/* Score Display */}
        <div className="flex justify-between items-center gap-2">
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl sm:rounded-3xl px-3 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 shadow-xl">
            <p className="text-white text-sm sm:text-lg md:text-2xl font-bold whitespace-nowrap">
              ⭐ {score}
            </p>
          </div>
          
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl sm:rounded-3xl px-3 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 shadow-xl">
            <p className="text-white text-sm sm:text-lg md:text-2xl font-bold whitespace-nowrap">
              📈 {Math.floor(progress)}%
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-white/90 rounded-full p-1 sm:p-2 shadow-xl">
          <Progress value={progress} className="h-2 sm:h-3 md:h-4" />
        </div>
      </div>
    </div>
  );
}
