/// <reference types="cypress" />

describe('Home', () => {
  it('Carga la home correctamente', () => {
    cy.visit('https://babelgroup.com/',{ timeout: 120000 })
    cy.url().should('include', 'babelgroup.com')
  })
})

describe('Header', () => {
  it('Muestra el menú principal', () => {
    cy.visit('https://babelgroup.com/', { timeout: 120000  })
    cy.get('header').should('exist')
  })
})

describe('Servicios', () => {
  it('Puede ir a la página de servicios', () => {
    cy.visit('https://babelgroup.com/')
    
    // Asegurarse de que el enlace esté visible antes de click
    cy.get('a[href*="servicios"]').first()
      .scrollIntoView()
      .click({ force: true })

    cy.url().should('include', 'servicios')
  })
})

describe('Servicios contenido', () => {
  it('Tiene contenido visible', () => {
    cy.visit('https://babelgroup.com/servicios/')
    
    cy.get('body').should('be.visible')
  })
})