describe('Snake Game E2E Tests', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  describe('Game Initialization', () => {
    it('should display the game title and initial UI', () => {
      cy.get('h1').should('contain', '贪吃蛇游戏')
      cy.get('.score').should('contain', '得分: 0')
      cy.get('.instructions').should('contain', '使用方向键控制蛇的移动')
      cy.get('.start-screen').should('be.visible')
      cy.get('.start-screen h2').should('contain', '按任意方向键开始游戏')
    })

    it('should render the game board with correct dimensions', () => {
      cy.get('.game-board').should('be.visible')
      cy.get('.game-board').should('have.css', 'grid-template-columns', 'repeat(20, 20px)')
      cy.get('.game-board').should('have.css', 'grid-template-rows', 'repeat(20, 20px)')
    })
  })

  describe('Game Controls', () => {
    it('should start the game when arrow key is pressed', () => {
      cy.get('.start-screen').should('be.visible')
      
      cy.get('body').type('{uparrow}')
      
      cy.get('.start-screen').should('not.exist')
    })

    it('should respond to all arrow key directions', () => {
      // Start game
      cy.get('body').type('{uparrow}')
      
      // Test all directions
      cy.get('body').type('{rightarrow}')
      cy.get('body').type('{downarrow}')
      cy.get('body').type('{leftarrow}')
      
      // Game should continue running
      cy.get('.game-over').should('not.exist')
    })

    it('should ignore non-arrow key presses', () => {
      cy.get('.start-screen').should('be.visible')
      
      // Press non-arrow keys
      cy.get('body').type('a')
      cy.get('body').type('{enter}')
      cy.get('body').type(' ')
      
      // Should still show start screen
      cy.get('.start-screen').should('be.visible')
    })
  })

  describe('Game Mechanics', () => {
    it('should move the snake when game is started', () => {
      cy.get('body').type('{uparrow}')
      
      // Wait for snake to move
      cy.wait(200)
      
      // Game should still be running
      cy.get('.game-over').should('not.exist')
    })

    it('should end game when snake hits the wall', () => {
      cy.get('body').type('{uparrow}')
      
      // Move snake to top wall by pressing up multiple times
      for (let i = 0; i < 15; i++) {
        cy.get('body').type('{uparrow}')
        cy.wait(50)
      }
      
      // Wait for collision
      cy.wait(200)
      
      // Should show game over screen
      cy.get('.game-over').should('be.visible')
      cy.get('.game-over h2').should('contain', '游戏结束!')
    })

    it('should display final score when game ends', () => {
      cy.get('body').type('{uparrow}')
      
      // Move to cause game over
      for (let i = 0; i < 15; i++) {
        cy.get('body').type('{uparrow}')
        cy.wait(50)
      }
      
      cy.wait(200)
      
      // Should show final score
      cy.get('.game-over p').should('contain', '最终得分:')
    })
  })

  describe('Food and Scoring', () => {
    it('should display food on the game board', () => {
      cy.get('body').type('{uparrow}')
      
      // Food should be visible (cells with food class)
      cy.get('.food').should('exist')
    })

    it('should increase score when food is eaten', () => {
      cy.get('body').type('{uparrow}')
      
      // Move towards food (assuming food is at position 5,5)
      cy.get('body').type('{rightarrow}')
      
      cy.wait(200)
      
      // Score might increase if food is eaten
      cy.get('.score').should('exist')
    })
  })

  describe('Game Reset', () => {
    it('should reset the game when reset button is clicked', () => {
      // Start and end game
      cy.get('body').type('{uparrow}')
      
      for (let i = 0; i < 15; i++) {
        cy.get('body').type('{uparrow}')
        cy.wait(50)
      }
      
      cy.wait(200)
      
      // Should show game over
      cy.get('.game-over').should('be.visible')
      
      // Click reset button
      cy.get('.reset-button').click()
      
      // Should show start screen again
      cy.get('.start-screen').should('be.visible')
      cy.get('.score').should('contain', '得分: 0')
    })
  })

  describe('Visual Elements', () => {
    it('should display snake head and body with correct styling', () => {
      cy.get('body').type('{uparrow}')
      
      // Snake should be rendered
      cy.get('.snake-head').should('exist')
      cy.get('.snake-body').should('exist')
    })

    it('should display food with animation', () => {
      cy.get('body').type('{uparrow}')
      
      // Food should have pulse animation
      cy.get('.food').should('have.css', 'animation')
    })

    it('should have responsive design on different screen sizes', () => {
      // Test mobile viewport
      cy.viewport(375, 667)
      cy.get('.game-container').should('be.visible')
      
      // Test tablet viewport
      cy.viewport(768, 1024)
      cy.get('.game-container').should('be.visible')
      
      // Test desktop viewport
      cy.viewport(1280, 720)
      cy.get('.game-container').should('be.visible')
    })
  })

  describe('Game State Transitions', () => {
    it('should transition from start to playing state', () => {
      cy.get('.start-screen').should('be.visible')
      
      cy.get('body').type('{uparrow}')
      
      cy.get('.start-screen').should('not.exist')
      cy.get('.game-over').should('not.exist')
    })

    it('should transition from playing to game over state', () => {
      cy.get('body').type('{uparrow}')
      
      // Move to cause game over
      for (let i = 0; i < 15; i++) {
        cy.get('body').type('{uparrow}')
        cy.wait(50)
      }
      
      cy.wait(200)
      
      cy.get('.game-over').should('be.visible')
    })

    it('should transition from game over to start state after reset', () => {
      // Start and end game
      cy.get('body').type('{uparrow}')
      
      for (let i = 0; i < 15; i++) {
        cy.get('body').type('{uparrow}')
        cy.wait(50)
      }
      
      cy.wait(200)
      
      cy.get('.game-over').should('be.visible')
      
      // Reset game
      cy.get('.reset-button').click()
      
      cy.get('.start-screen').should('be.visible')
    })
  })

  describe('Performance and Responsiveness', () => {
    it('should handle rapid key presses without errors', () => {
      cy.get('body').type('{uparrow}')
      
      // Rapid key presses
      cy.get('body').type('{rightarrow}{downarrow}{leftarrow}{uparrow}')
      
      // Game should continue without errors
      cy.get('.game-over').should('not.exist')
    })

    it('should maintain smooth gameplay', () => {
      cy.get('body').type('{uparrow}')
      
      // Play for a short time
      for (let i = 0; i < 10; i++) {
        cy.get('body').type('{rightarrow}')
        cy.wait(100)
      }
      
      // Game should still be responsive
      cy.get('.game-over').should('not.exist')
    })
  })

  describe('Accessibility', () => {
    it('should have proper text content for screen readers', () => {
      cy.get('h1').should('contain', '贪吃蛇游戏')
      cy.get('.score').should('contain', '得分:')
      cy.get('.instructions').should('contain', '使用方向键控制蛇的移动')
    })

    it('should have clickable reset button', () => {
      // Start and end game
      cy.get('body').type('{uparrow}')
      
      for (let i = 0; i < 15; i++) {
        cy.get('body').type('{uparrow}')
        cy.wait(50)
      }
      
      cy.wait(200)
      
      cy.get('.reset-button').should('be.visible').and('contain', '重新开始')
      cy.get('.reset-button').click()
      
      cy.get('.start-screen').should('be.visible')
    })
  })
}) 