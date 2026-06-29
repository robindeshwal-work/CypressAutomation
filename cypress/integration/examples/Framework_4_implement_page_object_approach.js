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

        cy.visit("https://rahulshettyacademy.com/angularpractice/")
        homepage.getNameEditBox().type(this.data.name)
        homepage.getGender().select(this.data.gender)
        // Validate the value of a textbox is equal to the desired value
        homepage.getTwoWayDataBinding().should('have.value',this.data.name)
        // Validate that a radio button is disabled
        homepage.getEntrepreneurRadioBtn().should('be.disabled')
        // Validate the minlength of name textbox is 2
        homepage.getNameEditBox().should('have.attr','minlength',2)
        homepage.getShopTab().click()   // click on Shop link
        // cy.pause() // It will pause the execution for you to debug or something
        this.data.productName.forEach(function(element)
        {
                cy.SelectProduct(element)
        });
       
        // The below cypress config is to increase timeout for a particular test case
        // Cypress.config('defaultCommandTimeout',7000)
        // Here this cypress timeout command is written at line 44, this new timeout 
        // will apply for the steps written after line 45, not for the steps before 44
        productpage.getCheckoutBtn().click()
        checkoutpage.getFinalCheckoutBtn().click()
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
})