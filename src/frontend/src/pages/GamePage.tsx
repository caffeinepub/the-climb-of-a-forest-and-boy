import { useState, useRef, useEffect } from 'react';
import { GameScene } from '../components/Game/GameScene';
import { StartScreen } from '../components/Game/StartScreen';
import { GameHUD } from '../components/Game/GameHUD';
import { GameOverScreen } from '../components/Game/GameOverScreen';
import { WinScreen } from '../components/Game/WinScreen';
import { ControlsIndicator } from '../components/Game/ControlsIndicator';
import { TouchControls } from '../components/Game/TouchControls';
import { useKeyboardControls } from '../hooks/useKeyboardControls';
import { useTouchControls } from '../hooks/useTouchControls';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { generatePlatforms, Platform } from '../components/Game/ClimbingMechanics';
import { ScoreManager } from '../components/Game/ScoreManager';
import { useGetScore, useSaveScore } from '../hooks/useQueries';
import { SiX, SiFacebook } from 'react-icons/si';

type GameState = 'start' | 'playing' | 'gameOver' | 'win';

export function GamePage() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [platforms] = useState<Platform[]>(() => generatePlatforms());
  const scoreManagerRef = useRef(new ScoreManager());
  const [currentScore, setCurrentScore] = useState(0);
  const [progress, setProgress] = useState(0);
  
  const keyboardControls = useKeyboardControls();
  const { controls: touchControls, setMoveLeft, setMoveRight, setJump } = useTouchControls();
  const deviceCapabilities = useDeviceCapabilities();
  
  const { data: backendHighScore } = useGetScore();
  const { mutate: saveScore } = useSaveScore();

  const highScore = backendHighScore ? Number(backendHighScore) : 0;

  useEffect(() => {
    if (gameState === 'playing') {
      const interval = setInterval(() => {
        setCurrentScore(scoreManagerRef.current.getCurrentScore());
        setProgress(scoreManagerRef.current.getProgress());
        
        if (scoreManagerRef.current.hasWon() && gameState === 'playing') {
          setGameState('win');
          const finalScore = scoreManagerRef.current.getMaxScore();
          if (finalScore > highScore) {
            saveScore(scoreManagerRef.current.getMaxHeight());
          }
        }
      }, 100);

      return () => clearInterval(interval);
    }
  }, [gameState, highScore, saveScore]);

  const handleStart = () => {
    scoreManagerRef.current.reset();
    setCurrentScore(0);
    setProgress(0);
    setGameState('playing');
  };

  const handlePositionChange = (position: { x: number; y: number; z: number }) => {
    scoreManagerRef.current.updateHeight(position.y);
  };

  const handleGameOver = () => {
    if (gameState === 'playing') {
      setGameState('gameOver');
      const finalScore = scoreManagerRef.current.getMaxScore();
      if (finalScore > highScore) {
        saveScore(scoreManagerRef.current.getMaxHeight());
      }
    }
  };

  const handleMainMenu = () => {
    setGameState('start');
  };

  return (
    <div className="w-screen h-screen relative overflow-hidden">
      {/* Game Scene - Always rendered */}
      {gameState !== 'start' && (
        <>
          <GameScene
            keyboardControls={keyboardControls}
            touchControls={touchControls}
            platforms={platforms}
            onPositionChange={handlePositionChange}
            onGameOver={handleGameOver}
            deviceCapabilities={deviceCapabilities}
          />
          
          <GameHUD score={currentScore} progress={progress} />
          <ControlsIndicator keyboardControls={keyboardControls} touchControls={touchControls} />
          
          {/* Touch Controls - Only visible on touch devices during gameplay */}
          {deviceCapabilities.isTouch && (
            <TouchControls
              onMoveLeft={setMoveLeft}
              onMoveRight={setMoveRight}
              onJump={setJump}
            />
          )}
        </>
      )}

      {/* Start Screen */}
      {gameState === 'start' && (
        <StartScreen onStart={handleStart} highScore={highScore} />
      )}

      {/* Game Over Screen */}
      {gameState === 'gameOver' && (
        <GameOverScreen
          score={scoreManagerRef.current.getMaxScore()}
          highScore={highScore}
          onRestart={handleStart}
          onMainMenu={handleMainMenu}
        />
      )}

      {/* Win Screen */}
      {gameState === 'win' && (
        <WinScreen
          score={scoreManagerRef.current.getMaxScore()}
          onRestart={handleStart}
          onMainMenu={handleMainMenu}
        />
      )}

      {/* Footer */}
      <footer className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/30 to-transparent p-2 sm:p-4 z-30 pointer-events-none">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-white text-xs sm:text-sm">
          <p className="drop-shadow-lg pointer-events-auto text-center sm:text-left">
            © {new Date().getFullYear()} Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-yellow-300 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <div className="flex gap-3 sm:gap-4 pointer-events-auto">
            <a href="#" className="hover:text-yellow-300 transition-colors" aria-label="Facebook">
              <SiFacebook size={18} className="sm:w-5 sm:h-5" />
            </a>
            <a href="#" className="hover:text-yellow-300 transition-colors" aria-label="X">
              <SiX size={18} className="sm:w-5 sm:h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
