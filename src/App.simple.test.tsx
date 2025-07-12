import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('Snake Game - Core Functionality', () => {
  beforeEach(() => {
    // Reset Math.random mock
    jest.clearAllMocks();
  });

  describe('Game Initialization', () => {
    test('renders game title and UI elements', () => {
      render(<App />);
      
      expect(screen.getByText('贪吃蛇游戏')).toBeInTheDocument();
      expect(screen.getByText('得分: 0')).toBeInTheDocument();
      expect(screen.getByText('使用方向键控制蛇的移动')).toBeInTheDocument();
      expect(screen.getByText('按任意方向键开始游戏')).toBeInTheDocument();
    });

    test('renders game board', () => {
      render(<App />);
      
      const gameBoard = screen.getByTestId('game-board');
      expect(gameBoard).toBeInTheDocument();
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

    test('responds to all arrow key directions', () => {
      render(<App />);
      
      // Start game
      fireEvent.keyDown(document, { key: 'ArrowUp' });
      
      // Test all directions
      fireEvent.keyDown(document, { key: 'ArrowRight' });
      fireEvent.keyDown(document, { key: 'ArrowDown' });
      fireEvent.keyDown(document, { key: 'ArrowLeft' });
      
      // Game should continue running
      expect(screen.queryByText('游戏结束!')).not.toBeInTheDocument();
    });

    test('ignores non-arrow key presses', () => {
      render(<App />);
      
      // Press non-arrow keys
      fireEvent.keyDown(document, { key: 'Enter' });
      fireEvent.keyDown(document, { key: 'Space' });
      fireEvent.keyDown(document, { key: 'A' });
      
      // Should still show start screen
      expect(screen.getByText('按任意方向键开始游戏')).toBeInTheDocument();
    });
  });

  describe('Game State Management', () => {
    test('maintains game state during play', () => {
      render(<App />);
      
      // Start game
      fireEvent.keyDown(document, { key: 'ArrowUp' });
      
      // Game should be in playing state
      expect(screen.queryByText('按任意方向键开始游戏')).not.toBeInTheDocument();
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

  describe('UI Elements', () => {
    test('displays score correctly', () => {
      render(<App />);
      
      const scoreElement = screen.getByText(/得分:/);
      expect(scoreElement).toBeInTheDocument();
      expect(scoreElement).toHaveTextContent('得分: 0');
    });

    test('shows game board with correct styling', () => {
      render(<App />);
      
      const gameBoard = screen.getByTestId('game-board');
      expect(gameBoard).toHaveClass('game-board');
    });
  });

  describe('Keyboard Event Handling', () => {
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
}); 