/// <reference types="Cypress" />
describe('My first Test suite', function()
{
    it('My first test case', function()
    {
        cy.visit("https://rahulshettyacademy.com/seleniumPractise/#/");
        cy.get('.search-keyword').type("ca");
    } )
})