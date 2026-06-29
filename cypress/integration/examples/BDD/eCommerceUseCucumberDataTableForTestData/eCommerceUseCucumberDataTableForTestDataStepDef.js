const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");

import HomePage from "../../pageObjects/HomePage";
import Products from "../../pageObjects/ProductsPage";
import Checkout from "../../pageObjects/CheckoutPage";
import Submission from "../../pageObjects/SubmissionPage";
// import { beforeEach } from "mocha";

const homepage=new HomePage();
const productpage=new Products()
const checkoutpage=new Checkout()
const submissionpage=new Submission()

let name
let gender

Given('I open ecommerce page',()=>
    {
        // the below url is comming from cypress.config.js file 
        // because env is declared as env variable there
        cy.visit(Cypress.env('url')+"angularpractice/")
    })

When('I fill the form details', function(dataTable) 
{   
        // We have declared "name" and "gender" variable at the top globally 
        // so that it can be accessed in the entire stepDefinition file
        name = dataTable.rawTable[1][0]
        gender= dataTable.rawTable[1][1]
        homepage.getNameEditBox().type(name)
        homepage.getGender().select(gender)
    }
)

Then('validate the forms behavior',() =>
    {
        homepage.getTwoWayDataBinding().should('have.value',name)
        homepage.getEntrepreneurRadioBtn().should('be.disabled')
        homepage.getNameEditBox().should('have.attr','minlength',2)
    })

Then('Select the shop page',() =>
    {
        homepage.getShopTab().click()   // click on Shop link
    })