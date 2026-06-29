const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");

Given('I open ecommerce website',()=>
{
    cy.log("open Rahul Shetty Academy Angular website")
    cy.visit("https://rahulshettyacademy.com/angularpractice/")
})

When('I click on shop tab', () =>
{
    cy.log("click on shop tab")
    cy.get(':nth-child(2) > a.nav-link').click()   // click on Shop link
})

When('I Click on checkout button',() =>
{
    cy.log("Click on checkout button")
    cy.contains('Checkout').click()
})

Then('I click on continue shopping', () =>
    {
        cy.log("click on continue shopping")
        cy.contains('Continue Shopping').click()

    })