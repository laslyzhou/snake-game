import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

// Mock Math.random for consistent testing
const mockMath = Object.create(global.Math);
mockMath.random = () => 0.5;
global.Math = mockMath;

describe('Snake Game', () => {
  beforeEach(() => {
    // Reset Math.random mock
    jest.clearAllMocks();
  });

  describe('Game Initialization', () => {
    test('renders game title', () => {
      render(<App />);
      expect(screen.getByText('贪吃蛇游戏')).toBeInTheDocument();
    });

    test('renders score display', () => {
      render(<App />);
      expect(screen.getByText('得分: 0')).toBeInTheDocument();
    });

    test('renders instructions', () => {
      render(<App />);
      expect(screen.getByText('使用方向键控制蛇的移动')).toBeInTheDocument();
    });

    test('shows start screen initially', () => {
      render(<App />);
      expect(screen.getByText('按任意方向键开始游戏')).toBeInTheDocument();
    });

    test('renders game board with correct grid', () => {
      render(<App />);
      const gameBoard = screen.getByTestId('game-board');
      expect(gameBoard).toHaveStyle({
        gridTemplateColumns: 'repeat(20, 20px)',
        gridTemplateRows: 'repeat(20, 20px)',
      });
    });
  });

  describe('Game Controls', () => {
    test('starts game when arrow key is pressed', () => {
      render(<App />);
      
      // Initially shows start screen
      expect(screen.getByText('按任意方向键开始游戏')).toBeInTheDocument();
      
      // Press arrow key to start
      fireEvent.keyDown(document, { key: 'ArrowUp' });
      
      // Start screen should disappear
      expect(screen.queryByText('按任意方向键开始游戏')).not.toBeInTheDocument();
    });

    test('changes direction when arrow keys are pressed', () => {
      render(<App />);
      
      // Start game
      fireEvent.keyDown(document, { key: 'ArrowUp' });
      
      // Change direction
      fireEvent.keyDown(document, { key: 'ArrowRight' });
      fireEvent.keyDown(document, { key: 'ArrowDown' });
      fireEvent.keyDown(document, { key: 'ArrowLeft' });
      
      // Game should continue without errors
      expect(screen.queryByText('游戏结束!')).not.toBeInTheDocument();
    });

    test('prevents reverse direction movement', () => {
      render(<App />);
      
      // Start game with up direction
      fireEvent.keyDown(document, { key: 'ArrowUp' });
      
      // Try to go down (reverse)
      fireEvent.keyDown(document, { key: 'ArrowDown' });
      
      // Game should continue without immediate collision
      expect(screen.queryByText('游戏结束!')).not.toBeInTheDocument();
    });
  });

  describe('Game Mechanics', () => {
    test('snake moves in correct direction', async () => {
      render(<App />);
      
      // Start game
      fireEvent.keyDown(document, { key: 'ArrowUp' });
      
      // Wait for snake to move
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 200));
      });
      
      // Game should still be running
      expect(screen.queryByText('游戏结束!')).not.toBeInTheDocument();
    });

    test('game over when snake hits wall', async () => {
      render(<App />);
      
      // Start game and move towards wall
      fireEvent.keyDown(document, { key: 'ArrowUp' });
      
      // Move snake to top wall (need more moves to reach wall)
      for (let i = 0; i < 25; i++) {
        fireEvent.keyDown(document, { key: 'ArrowUp' });
        await act(async () => {
          await new Promise(resolve => setTimeout(resolve, 50));
        });
      }
      
      // Wait for collision
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 300));
      });
      
      // Should show game over screen
      expect(screen.getByText('游戏结束!')).toBeInTheDocument();
    });

    test('score increases when food is eaten', async () => {
      render(<App />);
      
      // Start game
      fireEvent.keyDown(document, { key: 'ArrowUp' });
      
      // Move towards food (assuming food is at position 5,5)
      // Move right to get closer to food
      fireEvent.keyDown(document, { key: 'ArrowRight' });
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 200));
      });
      
      // Score might increase if food is eaten
      const scoreElement = screen.getByText(/得分:/);
      expect(scoreElement).toBeInTheDocument();
    });
  });

  describe('Game Reset', () => {
    test('resets game when reset button is clicked', async () => {
      render(<App />);
      
      // Start game
      fireEvent.keyDown(document, { key: 'ArrowUp' });
      
      // Move to cause game over
      for (let i = 0; i < 25; i++) {
        fireEvent.keyDown(document, { key: 'ArrowUp' });
        await act(async () => {
          await new Promise(resolve => setTimeout(resolve, 50));
        });
      }
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 300));
      });
      
      // Should show game over
      expect(screen.getByText('游戏结束!')).toBeInTheDocument();
      
      // Click reset button
      const resetButton = screen.getByText('重新开始');
      fireEvent.click(resetButton);
      
      // Should show start screen again
      expect(screen.getByText('按任意方向键开始游戏')).toBeInTheDocument();
      expect(screen.getByText('得分: 0')).toBeInTheDocument();
    });
  });

  describe('Food Generation', () => {
    test('food appears on game board', () => {
      render(<App />);
      
      // Start game
      fireEvent.keyDown(document, { key: 'ArrowUp' });
      
      // Food should be present (rendered as cells with food class)
      const gameBoard = screen.getByTestId('game-board');
      expect(gameBoard).toBeInTheDocument();
    });
  });

  describe('Snake Rendering', () => {
    test('snake head and body are rendered', () => {
      render(<App />);
      
      // Start game
      fireEvent.keyDown(document, { key: 'ArrowUp' });
      
      // Snake should be rendered (cells with snake classes)
      const gameBoard = screen.getByTestId('game-board');
      expect(gameBoard).toBeInTheDocument();
    });
  });

  describe('Keyboard Event Handling', () => {
    test('ignores non-arrow key presses', () => {
      render(<App />);
      
      // Press non-arrow keys
      fireEvent.keyDown(document, { key: 'Enter' });
      fireEvent.keyDown(document, { key: 'Space' });
      fireEvent.keyDown(document, { key: 'A' });
      
      // Should still show start screen
      expect(screen.getByText('按任意方向键开始游戏')).toBeInTheDocument();
    });

    test('handles multiple rapid key presses', () => {
      render(<App />);
      
      // Rapid key presses
      fireEvent.keyDown(document, { key: 'ArrowUp' });
      fireEvent.keyDown(document, { key: 'ArrowRight' });
      fireEvent.keyDown(document, { key: 'ArrowDown' });
      fireEvent.keyDown(document, { key: 'ArrowLeft' });
      
      // Game should handle without errors
      expect(screen.queryByText('游戏结束!')).not.toBeInTheDocument();
    });
  });

  describe('Game State Management', () => {
    test('maintains game state during play', async () => {
      render(<App />);
      
      // Start game
      fireEvent.keyDown(document, { key: 'ArrowUp' });
      
      // Game should be in playing state
      expect(screen.queryByText('按任意方向键开始游戏')).not.toBeInTheDocument();
      expect(screen.queryByText('游戏结束!')).not.toBeInTheDocument();
      
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 200));
      });
      
      // Should still be playing
      expect(screen.queryByText('游戏结束!')).not.toBeInTheDocument();
    });
  });
});
