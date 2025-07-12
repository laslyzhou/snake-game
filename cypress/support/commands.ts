// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

// Custom command to start the snake game
Cypress.Commands.add('startSnakeGame', () => {
  cy.get('body').type('{uparrow}')
  cy.get('.start-screen').should('not.exist')
})

// Custom command to end the snake game by hitting wall
Cypress.Commands.add('endSnakeGame', () => {
  // Move snake to top wall to cause game over
  for (let i = 0; i < 15; i++) {
    cy.get('body').type('{uparrow}')
    cy.wait(50)
  }
  cy.wait(200)
  cy.get('.game-over').should('be.visible')
})

// Custom command to reset the snake game
Cypress.Commands.add('resetSnakeGame', () => {
  cy.get('.reset-button').click()
  cy.get('.start-screen').should('be.visible')
  cy.get('.score').should('contain', '得分: 0')
})

// Custom command to wait for game to be ready
Cypress.Commands.add('waitForGameReady', () => {
  cy.get('.game-container').should('be.visible')
  cy.get('.start-screen').should('be.visible')
})

// Custom command to check game state
Cypress.Commands.add('checkGameState', (expectedState: 'start' | 'playing' | 'gameOver') => {
  switch (expectedState) {
    case 'start':
      cy.get('.start-screen').should('be.visible')
      cy.get('.game-over').should('not.exist')
      break
    case 'playing':
      cy.get('.start-screen').should('not.exist')
      cy.get('.game-over').should('not.exist')
      break
    case 'gameOver':
      cy.get('.game-over').should('be.visible')
      break
  }
})

// Custom command to move snake in specific direction
Cypress.Commands.add('moveSnake', (direction: 'up' | 'down' | 'left' | 'right', times: number = 1) => {
  const keyMap = {
    up: '{uparrow}',
    down: '{downarrow}',
    left: '{leftarrow}',
    right: '{rightarrow}'
  }
  
  for (let i = 0; i < times; i++) {
    cy.get('body').type(keyMap[direction])
    cy.wait(50)
  }
})

// Custom command to check score
Cypress.Commands.add('checkScore', (expectedScore: number) => {
  cy.get('.score').should('contain', `得分: ${expectedScore}`)
})

// Custom command to verify snake elements
Cypress.Commands.add('verifySnakeElements', () => {
  cy.get('.snake-head').should('exist')
  cy.get('.snake-body').should('exist')
  cy.get('.food').should('exist')
})

// Custom command to test responsive design
Cypress.Commands.add('testResponsiveDesign', () => {
  const viewports = [
    { width: 375, height: 667, name: 'mobile' },
    { width: 768, height: 1024, name: 'tablet' },
    { width: 1280, height: 720, name: 'desktop' }
  ]
  
  viewports.forEach(viewport => {
    cy.viewport(viewport.width, viewport.height)
    cy.get('.game-container').should('be.visible')
  })
}) 