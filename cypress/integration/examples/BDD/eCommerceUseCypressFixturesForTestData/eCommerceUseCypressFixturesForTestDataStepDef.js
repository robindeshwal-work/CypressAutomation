const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");

import HomePage from "../../pageObjects/HomePage";
import Products from "../../pageObjects/ProductsPage";
import Checkout from "../../pageObjects/CheckoutPage";
import Submission from "../../pageObjects/SubmissionPage";
import { beforeEach } from "mocha";

const homepage=new HomePage();
const productpage=new Products()
const checkoutpage=new Checkout()
const submissionpage=new Submission()

Given('I open ecommerce page',()=>
{
    // the below url is comming from cypress.config.js file 
    // because env is declared as env variable there
    cy.visit(Cypress.env('url')+"angularpractice/")
    })

When('I add items to cart', () =>
{
    homepage.getShopTab().click() // Click on Shop tab
    // with below cy.fixture, we access test data "productName" from example.json file
    cy.fixture('example.json').then(function(data)
    {
        this.data=data

    this.data.productName.forEach(function(element)
    {
            // SelectProduct is custom cypress command that we have made, 
            // it is written in cypress/support/command.js file
            cy.SelectProduct(element)
    });
    productpage.getCheckoutBtn().click()
})
})

When('validate the total prices',() =>
{
    var sum=0;
        checkoutpage.getProductsAmount().each(($el,index,$list) =>
        {
            const amount=$el.text();
            var amountExtract=amount.split(" ") 
            cy.log(amountExtract[1]) // It will print all amount for all products
            amountExtract =amountExtract[1].trim()
            // sum=Number(sum)+Number(amountExtract)
            sum=sum+Number(amountExtract)
        
        }).then(function() 
        // Since all above commands are non-cypress commands, so code will execute asynchronously,
        //  so we need to resolve the promise so that code gets executed in sequence and get 
        // proper value of sum
        {
            cy.log("sum of amount of all products is "+ sum)
        })

        checkoutpage.getTotalAmount().then(function(element)
        {
            var totalAmount=element.text()
            totalAmount= totalAmount.split(" ")
            totalAmount=totalAmount[1].trim()
            totalAmount=Number(totalAmount)
            // Below code statement will compare total amount with sum of all products amount
            expect(totalAmount).to.equal(sum)
        })
        checkoutpage.getFinalCheckoutBtn().click()
})

Then('Select the country submit and verify Success message', () =>
    {
        cy.log("click on continue shopping")
        // cy.contains('Continue Shopping').click()

        submissionpage.getCountryTextBox().type("India")
        submissionpage.getCountryName().click()
        submissionpage.getAgreeCheckbox().click({force:true})
        submissionpage.getPurchaseBtn().click()
        submissionpage.getAlertText().then(function(element)
        {
            const alertText = element.text()
            expect(alertText.includes("Success")).to.be.true
        })

    })