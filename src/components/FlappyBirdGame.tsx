import React, { useRef, useEffect } from 'react';
import { Play, RotateCcw, Trophy, Zap } from 'lucide-react';
import { useFlappyBird } from '../hooks/useFlappyBird';

export const FlappyBirdGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { gameState, jump, startGame, resetGame } = useFlappyBird(canvasRef);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        if (gameState.gameOver || !gameState.isPlaying) {
          gameState.gameOver ? resetGame() : startGame();
        } else {
          jump();
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameState, jump, startGame, resetGame]);

  const handleCanvasClick = () => {
    if (gameState.gameOver || !gameState.isPlaying) {
      gameState.gameOver ? resetGame() : startGame();
    } else {
      jump();
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 backdrop-blur-sm rounded-2xl p-8 border border-indigo-500/30">
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full mb-4">
          <Zap className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Monad Flappy Bird</h2>
        <p className="text-gray-300">Navigate through the blockchain obstacles!</p>
      </div>

      {/* Game Stats */}
      <div className="flex justify-center gap-6 mb-6">
        <div className="bg-black/30 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-cyan-400">{gameState.score}</div>
          <div className="text-sm text-gray-400">Score</div>
        </div>
        <div className="bg-black/30 rounded-lg p-4 text-center">
          <div className="flex items-center justify-center gap-1">
            <Trophy className="w-5 h-5 text-yellow-400" />
            <span className="text-2xl font-bold text-yellow-400">{gameState.highScore}</span>
          </div>
          <div className="text-sm text-gray-400">Best</div>
        </div>
      </div>

      {/* Game Canvas */}
      <div className="relative bg-black/50 rounded-xl overflow-hidden mb-6">
        <canvas
          ref={canvasRef}
          width={800}
          height={400}
          onClick={handleCanvasClick}
          className="w-full h-auto cursor-pointer"
          style={{ maxWidth: '100%' }}
        />

        {/* Game Overlay */}
        {!gameState.isPlaying && !gameState.gameOver && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-4">Ready to Fly?</div>
              <div className="text-gray-300 mb-6">Click or press SPACE to start</div>
              <button
                onClick={startGame}
                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold rounded-lg transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-center gap-2">
                  <Play className="w-5 h-5" />
                  Start Game
                </div>
              </button>
            </div>
          </div>
        )}

        {gameState.gameOver && (
          <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl font-bold text-red-400 mb-2">Game Over!</div>
              <div className="text-xl text-white mb-2">Score: {gameState.score}</div>
              {gameState.score === gameState.highScore && gameState.score > 0 && (
                <div className="text-lg text-yellow-400 mb-4 flex items-center justify-center gap-2">
                  <Trophy className="w-5 h-5" />
                  New High Score!
                </div>
              )}
              <div className="text-gray-300 mb-6">Click or press SPACE to restart</div>
              <button
                onClick={resetGame}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white font-bold rounded-lg transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-center gap-2">
                  <RotateCcw className="w-5 h-5" />
                  Play Again
                </div>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Game Instructions */}
      <div className="bg-black/20 rounded-lg p-4">
        <h3 className="text-lg font-bold text-white mb-2">How to Play</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-300">
          <div>• Click or press SPACE to jump</div>
          <div>• Avoid the purple obstacles</div>
          <div>• Collect points by passing through gaps</div>
          <div>• Beat your high score!</div>
        </div>
      </div>
    </div>
  );
};