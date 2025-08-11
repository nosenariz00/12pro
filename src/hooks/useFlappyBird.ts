import { useState, useCallback, useEffect, useRef } from 'react';
import { GameState, Bird, Pipe } from '../types';

const GRAVITY = 0.5;
const JUMP_FORCE = -8;
const PIPE_WIDTH = 60;
const PIPE_GAP = 150;
const PIPE_SPEED = 2;

export const useFlappyBird = (canvasRef: React.RefObject<HTMLCanvasElement>) => {
  const [gameState, setGameState] = useState<GameState>({
    isPlaying: false,
    score: 0,
    highScore: parseInt(localStorage.getItem('monad-flappy-highscore') || '0'),
    gameOver: false,
  });

  const birdRef = useRef<Bird>({ x: 100, y: 200, velocity: 0 });
  const pipesRef = useRef<Pipe[]>([]);
  const animationRef = useRef<number>();

  const jump = useCallback(() => {
    if (!gameState.gameOver && gameState.isPlaying) {
      birdRef.current.velocity = JUMP_FORCE;
    }
  }, [gameState.gameOver, gameState.isPlaying]);

  const startGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      isPlaying: true,
      gameOver: false,
      score: 0,
    }));
    
    birdRef.current = { x: 100, y: 200, velocity: 0 };
    pipesRef.current = [];
  }, []);

  const resetGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      isPlaying: false,
      gameOver: false,
      score: 0,
    }));
    
    birdRef.current = { x: 100, y: 200, velocity: 0 };
    pipesRef.current = [];
  }, []);

  const gameLoop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw gradient background
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#1a0533');
    gradient.addColorStop(0.5, '#2d1b69');
    gradient.addColorStop(1, '#000000');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (gameState.isPlaying && !gameState.gameOver) {
      // Update bird
      birdRef.current.velocity += GRAVITY;
      birdRef.current.y += birdRef.current.velocity;

      // Generate pipes
      if (pipesRef.current.length === 0 || 
          pipesRef.current[pipesRef.current.length - 1].x < canvas.width - 200) {
        const topHeight = Math.random() * (canvas.height - PIPE_GAP - 100) + 50;
        pipesRef.current.push({
          x: canvas.width,
          topHeight,
          bottomY: topHeight + PIPE_GAP,
          passed: false,
        });
      }

      // Update pipes
      pipesRef.current = pipesRef.current.filter(pipe => {
        pipe.x -= PIPE_SPEED;
        
        // Check scoring
        if (!pipe.passed && pipe.x + PIPE_WIDTH < birdRef.current.x) {
          pipe.passed = true;
          setGameState(prev => ({ ...prev, score: prev.score + 1 }));
        }
        
        return pipe.x > -PIPE_WIDTH;
      });

      // Check collisions
      const bird = birdRef.current;
      let collision = false;

      // Ground/ceiling collision
      if (bird.y <= 0 || bird.y >= canvas.height - 30) {
        collision = true;
      }

      // Pipe collision
      pipesRef.current.forEach(pipe => {
        if (bird.x < pipe.x + PIPE_WIDTH && bird.x + 30 > pipe.x) {
          if (bird.y < pipe.topHeight || bird.y + 30 > pipe.bottomY) {
            collision = true;
          }
        }
      });

      if (collision) {
        setGameState(prev => {
          const newHighScore = Math.max(prev.score, prev.highScore);
          localStorage.setItem('monad-flappy-highscore', newHighScore.toString());
          return {
            ...prev,
            gameOver: true,
            highScore: newHighScore,
          };
        });
      }
    }

    // Draw pipes with Monad theme
    pipesRef.current.forEach(pipe => {
      // Top pipe
      const topGradient = ctx.createLinearGradient(pipe.x, 0, pipe.x + PIPE_WIDTH, 0);
      topGradient.addColorStop(0, '#8b5cf6');
      topGradient.addColorStop(1, '#6d28d9');
      ctx.fillStyle = topGradient;
      ctx.fillRect(pipe.x, 0, PIPE_WIDTH, pipe.topHeight);
      
      // Bottom pipe
      const bottomGradient = ctx.createLinearGradient(pipe.x, pipe.bottomY, pipe.x + PIPE_WIDTH, canvas.height);
      bottomGradient.addColorStop(0, '#8b5cf6');
      bottomGradient.addColorStop(1, '#6d28d9');
      ctx.fillStyle = bottomGradient;
      ctx.fillRect(pipe.x, pipe.bottomY, PIPE_WIDTH, canvas.height - pipe.bottomY);
      
      // Pipe glow effect
      ctx.shadowColor = '#8b5cf6';
      ctx.shadowBlur = 10;
      ctx.strokeStyle = '#a855f7';
      ctx.lineWidth = 2;
      ctx.strokeRect(pipe.x, 0, PIPE_WIDTH, pipe.topHeight);
      ctx.strokeRect(pipe.x, pipe.bottomY, PIPE_WIDTH, canvas.height - pipe.bottomY);
      ctx.shadowBlur = 0;
    });

    // Draw bird with Monad theme
    const bird = birdRef.current;
    ctx.save();
    
    // Bird glow
    ctx.shadowColor = '#06ffa5';
    ctx.shadowBlur = 15;
    
    // Bird body
    ctx.fillStyle = '#06ffa5';
    ctx.beginPath();
    ctx.arc(bird.x + 15, bird.y + 15, 15, 0, Math.PI * 2);
    ctx.fill();
    
    // Bird inner glow
    ctx.fillStyle = '#34d399';
    ctx.beginPath();
    ctx.arc(bird.x + 15, bird.y + 15, 10, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.restore();

    animationRef.current = requestAnimationFrame(gameLoop);
  }, [gameState, canvasRef]);

  useEffect(() => {
    if (gameState.isPlaying || gameState.gameOver) {
      animationRef.current = requestAnimationFrame(gameLoop);
    }
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [gameLoop, gameState.isPlaying, gameState.gameOver]);

  return {
    gameState,
    jump,
    startGame,
    resetGame,
  };
};