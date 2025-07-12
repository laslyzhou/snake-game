// ***********************************************************
// This example support/e2e.ts is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'

// Alternatively you can use CommonJS syntax:
// require('./commands')

// Add custom commands for snake game testing
declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to start the snake game
       * @example cy.startSnakeGame()
       */
      startSnakeGame(): Chainable<void>
      
      /**
       * Custom command to end the snake game by hitting wall
       * @example cy.endSnakeGame()
       */
      endSnakeGame(): Chainable<void>
      
      /**
       * Custom command to reset the snake game
       * @example cy.resetSnakeGame()
       */
      resetSnakeGame(): Chainable<void>
      
      /**
       * Custom command to wait for game to be ready
       * @example cy.waitForGameReady()
       */
      waitForGameReady(): Chainable<void>
      
      /**
       * Custom command to check game state
       * @example cy.checkGameState('playing')
       */
      checkGameState(expectedState: 'start' | 'playing' | 'gameOver'): Chainable<void>
      
      /**
       * Custom command to move snake in specific direction
       * @example cy.moveSnake('up', 3)
       */
      moveSnake(direction: 'up' | 'down' | 'left' | 'right', times?: number): Chainable<void>
      
      /**
       * Custom command to check score
       * @example cy.checkScore(10)
       */
      checkScore(expectedScore: number): Chainable<void>
      
      /**
       * Custom command to verify snake elements
       * @example cy.verifySnakeElements()
       */
      verifySnakeElements(): Chainable<void>
      
      /**
       * Custom command to test responsive design
       * @example cy.testResponsiveDesign()
       */
      testResponsiveDesign(): Chainable<void>
    }
  }
} 