import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Point, Direction } from '../types';
import { GRID_SIZE, INITIAL_SNAKE, GAME_SPEED } from '../constants';
import { Trophy, RefreshCw } from 'lucide-react';

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(Direction.UP);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const directionRef = useRef<Direction>(Direction.UP);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setFood(generateFood(INITIAL_SNAKE));
    setDirection(Direction.UP);
    directionRef.current = Direction.UP;
    setIsGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (directionRef.current !== Direction.DOWN) setDirection(Direction.UP);
          break;
        case 'ArrowDown':
        case 's':
          if (directionRef.current !== Direction.UP) setDirection(Direction.DOWN);
          break;
        case 'ArrowLeft':
        case 'a':
          if (directionRef.current !== Direction.RIGHT) setDirection(Direction.LEFT);
          break;
        case 'ArrowRight':
        case 'd':
          if (directionRef.current !== Direction.LEFT) setDirection(Direction.RIGHT);
          break;
        case ' ':
          if (isGameOver) resetGame();
          else setIsPaused((prev) => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGameOver]);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  useEffect(() => {
    if (isGameOver || isPaused) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = { ...head };

        switch (directionRef.current) {
          case Direction.UP:
            newHead.y -= 1;
            break;
          case Direction.DOWN:
            newHead.y += 1;
            break;
          case Direction.LEFT:
            newHead.x -= 1;
            break;
          case Direction.RIGHT:
            newHead.x += 1;
            break;
        }

        // Collision Check (Walls)
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setIsGameOver(true);
          return prevSnake;
        }

        // Collision Check (Self)
        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Eat Food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => {
            const next = s + 10;
            if (next > highScore) setHighScore(next);
            return next;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const gameLoop = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(gameLoop);
  }, [isGameOver, isPaused, food, highScore, generateFood]);

  // Drawing Logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear canvas
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Grid Lines (Subtle)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw Snake
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#00FFFF' : '#00AFAF';
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#00FFFF';
      
      // Rounded corners for snake
      const radius = 4;
      ctx.beginPath();
      ctx.roundRect(
        segment.x * cellSize + 1,
        segment.y * cellSize + 1,
        cellSize - 2,
        cellSize - 2,
        radius
      );
      ctx.fill();
    });

    // Draw Food
    ctx.fillStyle = '#FF00FF';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#FF00FF';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 2 - 2,
      0,
      Math.PI * 2
    );
    ctx.fill();
    
    // Reset shadow for text or other elements
    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="relative flex flex-col items-center gap-6">
      {/* Score HUD */}
      <div className="flex justify-between w-full max-w-[400px] px-2 font-mono uppercase tracking-widest text-xs">
        <div className="flex items-center gap-2">
          <span className="text-zinc-500">Score</span>
          <span className="text-cyan-400 text-lg font-bold">{score}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-zinc-500">Best</span>
          <span className="text-pink-500 text-lg font-bold">{highScore}</span>
        </div>
      </div>

      <div className="relative group">
        {/* Glow behind canvas */}
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
        
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="relative bg-black rounded-lg border border-white/10 shadow-2xl"
        />

        {/* Overlay Screens */}
        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm rounded-lg"
            >
              <div className="text-center p-8">
                {isGameOver ? (
                  <>
                    <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-4 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]" />
                    <h2 className="text-4xl font-bold text-white mb-2 tracking-tighter">GAME OVER</h2>
                    <p className="text-zinc-400 text-sm mb-6 uppercase tracking-widest">Final Score: {score}</p>
                    <button
                      onClick={resetGame}
                      className="px-8 py-3 bg-cyan-500 text-black font-bold uppercase tracking-widest rounded-full hover:bg-cyan-400 transition-colors flex items-center gap-2 mx-auto"
                    >
                      <RefreshCw className="w-4 h-4" /> Try Again
                    </button>
                  </>
                ) : (
                  <>
                    <h2 className="text-5xl font-bold text-white mb-6 tracking-tighter">PAUSED</h2>
                    <button
                      onClick={() => setIsPaused(false)}
                      className="px-8 py-3 bg-fuchsia-500 text-white font-bold uppercase tracking-widest rounded-full hover:bg-fuchsia-400 transition-colors shadow-[0_0_20px_rgba(192,38,211,0.4)]"
                    >
                      Resume Play
                    </button>
                    <p className="mt-6 text-zinc-500 text-[10px] uppercase tracking-widest">
                      Press SPACE to toggle, Arrow Keys to move
                    </p>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls Legend */}
      <div className="grid grid-cols-2 gap-4 text-[10px] items-center text-zinc-500 font-mono uppercase tracking-widest">
        <div className="flex items-center gap-2">
          <kbd className="px-2 py-1 bg-zinc-900 border border-zinc-800 rounded text-zinc-300">ARROWS</kbd>
          <span>Move Snake</span>
        </div>
        <div className="flex items-center gap-2">
          <kbd className="px-2 py-1 bg-zinc-900 border border-zinc-800 rounded text-zinc-300">SPACE</kbd>
          <span>Pause / Start</span>
        </div>
      </div>
    </div>
  );
};
