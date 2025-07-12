import React, { useState, useEffect, useCallback } from 'react';
import './App.css';

// 游戏配置
const BOARD_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const GAME_SPEED = 150;

// 方向键映射
const DIRECTIONS = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
};

interface Position {
  x: number;
  y: number;
}

interface GameState {
  snake: Position[];
  food: Position;
  direction: Position;
  gameOver: boolean;
  score: number;
  gameStarted: boolean;
}

function App() {
  const [gameState, setGameState] = useState<GameState>({
    snake: INITIAL_SNAKE,
    food: { x: 5, y: 5 },
    direction: INITIAL_DIRECTION,
    gameOver: false,
    score: 0,
    gameStarted: false,
  });

  // 生成随机食物位置
  const generateFood = useCallback((): Position => {
    let newFood: Position;
    do {
      newFood = {
        x: Math.floor(Math.random() * BOARD_SIZE),
        y: Math.floor(Math.random() * BOARD_SIZE),
      };
    } while (gameState.snake.some((segment) => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
  }, [gameState.snake]);

  // 检查碰撞
  const checkCollision = useCallback((head: Position): boolean => {
    // 检查墙壁碰撞
    if (head.x < 0 || head.x >= BOARD_SIZE || head.y < 0 || head.y >= BOARD_SIZE) {
      return true;
    }
    // 检查自身碰撞
    return gameState.snake.some(segment => segment.x === head.x && segment.y === head.y);
  }, [gameState.snake]);

  // 移动蛇
  const moveSnake = useCallback(() => {
    if (gameState.gameOver || !gameState.gameStarted) return;

    setGameState(prevState => {
      const newSnake = [...prevState.snake];
      const head = { ...newSnake[0] };
      
      // 移动蛇头
      head.x += prevState.direction.x;
      head.y += prevState.direction.y;

      // 调试日志
      if (process.env.NODE_ENV === 'development') {
        console.log('🐍 蛇移动:', {
          direction: prevState.direction,
          newHead: head,
          score: prevState.score
        });
      }

      // 检查碰撞
      if (checkCollision(head)) {
        if (process.env.NODE_ENV === 'development') {
          console.log('💥 游戏结束 - 碰撞检测');
        }
        return { ...prevState, gameOver: true };
      }

      newSnake.unshift(head);

      // 检查是否吃到食物
      if (head.x === prevState.food.x && head.y === prevState.food.y) {
        // 吃到食物，生成新的食物，增加分数
        const newFood = generateFood();
        if (process.env.NODE_ENV === 'development') {
          console.log('🍎 吃到食物! 新分数:', prevState.score + 10);
        }
        return {
          ...prevState,
          snake: newSnake,
          food: newFood,
          score: prevState.score + 10,
        };
      } else {
        // 没吃到食物，移除尾部
        newSnake.pop();
        return {
          ...prevState,
          snake: newSnake,
        };
      }
    });
  }, [gameState.gameOver, gameState.gameStarted, checkCollision, generateFood]);

  // 处理键盘输入
  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    const newDirection = DIRECTIONS[event.key as keyof typeof DIRECTIONS];
    
    if (newDirection) {
      event.preventDefault();
      
      // 调试日志
      if (process.env.NODE_ENV === 'development') {
        console.log('⌨️ 按键事件:', {
          key: event.key,
          newDirection,
          timestamp: new Date().toISOString()
        });
      }
      
      setGameState(prevState => {
        // 防止反向移动
        if (prevState.direction.x === -newDirection.x && prevState.direction.y === -newDirection.y) {
          if (process.env.NODE_ENV === 'development') {
            console.log('⚠️ 阻止反向移动');
          }
          return prevState;
        }
        return { ...prevState, direction: newDirection, gameStarted: true };
      });
    }
  }, []);

  // 重置游戏
  const resetGame = () => {
    setGameState({
      snake: INITIAL_SNAKE,
      food: { x: 5, y: 5 },
      direction: INITIAL_DIRECTION,
      gameOver: false,
      score: 0,
      gameStarted: false,
    });
  };

  // 游戏循环
  useEffect(() => {
    const gameInterval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(gameInterval);
  }, [moveSnake]);

  // 键盘事件监听
  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  // 渲染游戏板
  const renderBoard = () => {
    const board = [];
    for (let y = 0; y < BOARD_SIZE; y++) {
      for (let x = 0; x < BOARD_SIZE; x++) {
        const isSnake = gameState.snake.some(segment => segment.x === x && segment.y === y);
        const isHead = gameState.snake[0]?.x === x && gameState.snake[0]?.y === y;
        const isFood = gameState.food.x === x && gameState.food.y === y;
        
        let className = 'cell';
        if (isSnake) {
          className += isHead ? ' snake-head' : ' snake-body';
        } else if (isFood) {
          className += ' food';
        }

        board.push(
          <div
            key={`${x}-${y}`}
            className={className}
            style={{
              gridColumn: x + 1,
              gridRow: y + 1,
            }}
          />
        );
      }
    }
    return board;
  };

  return (
    <div className="App">
      <div className="game-container">
        <h1>贪吃蛇游戏</h1>
        
        <div className="game-info">
          <div className="score">得分: {gameState.score}</div>
          <div className="instructions">
            使用方向键控制蛇的移动
          </div>
        </div>

        <div 
          className="game-board"
          data-testid="game-board"
          style={{
            gridTemplateColumns: `repeat(${BOARD_SIZE}, 20px)`,
            gridTemplateRows: `repeat(${BOARD_SIZE}, 20px)`,
          }}
        >
          {renderBoard()}
        </div>

        {gameState.gameOver && (
          <div className="game-over">
            <h2>游戏结束!</h2>
            <p>最终得分: {gameState.score}</p>
            <button onClick={resetGame} className="reset-button">
              重新开始
            </button>
          </div>
        )}

        {!gameState.gameStarted && !gameState.gameOver && (
          <div className="start-screen">
            <h2>按任意方向键开始游戏</h2>
          </div>
        )}

        {/* 调试面板 - 仅在开发环境显示 */}
        {process.env.NODE_ENV === 'development' && (
          <div className="debug-panel">
            <h3>🐛 调试信息</h3>
            <div>游戏状态: {gameState.gameStarted ? '进行中' : gameState.gameOver ? '结束' : '未开始'}</div>
            <div>蛇长度: {gameState.snake.length}</div>
            <div>蛇头位置: ({gameState.snake[0]?.x}, {gameState.snake[0]?.y})</div>
            <div>食物位置: ({gameState.food.x}, {gameState.food.y})</div>
            <div>当前方向: ({gameState.direction.x}, {gameState.direction.y})</div>
            <div>分数: {gameState.score}</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
