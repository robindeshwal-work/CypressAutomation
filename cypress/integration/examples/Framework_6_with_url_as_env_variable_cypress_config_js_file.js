// <reference types ="Cypress" />
import HomePage from "./pageObjects/HomePage" ;
import Products from "./pageObjects/ProductsPage";
import Checkout from "./pageObjects/CheckoutPage";
import Submission from "./pageObjects/SubmissionPage";

describe("my framework", function()
{

    before(function()
    {   
        cy.fixture('example.json').then(function(data)
        {
            this.data=data
        })
    })

    it("my framework test", function()
    {   
        // The below cypress config is to increase timeout for a particular test case
        // Cypress.config('defaultCommandTimeout',9000)
        const homepage=new HomePage();
        const productpage=new Products()
        const checkoutpage=new Checkout()
        const submissionpage=new Submission()
        cy.visit(Cypress.env('url')+"angularpractice/")
        homepage.getShopTab().click()   // click on Shop link      
    })
})