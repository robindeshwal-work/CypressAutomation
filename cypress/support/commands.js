// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
require('cypress-iframe');
import 'cypress-iframe';
import Products from '../integration/examples/pageObjects/ProductsPage';
const productPage=new Products;

// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
Cypress.Commands.add("SelectProduct", (productName) => 
{
    // cy.get('h4.card-title').each(($el,index,$list) =>
        // replaced above locators with PageobjectModel approach below
        productPage.getProductName().each(($el,index,$list) =>

    {
        if($el.text().includes(productName))
        {
            // cy.get('button.btn.btn-info').eq(index).click()
//             // replaced above locators with PageobjectModel approach below
            productPage.getAddToCartBtn().eq(index).click()
        }
    })
})
// Below command LoginAPI is to store login id and password as tokem to login to website
Cypress.Commands.add("LoginAPI", () =>
{
    cy.request('POST',"https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            "userEmail": "robindeshwal1288@gmail.com",
            "userPassword": "Robin@123"
        }
    ).then(function(response)
    {
        expect(response.status).to.eq(200)
        Cypress.env('token',response.body.token); //token is an environment variable 
        // and token will be retrieved from response body with "response.body.token" and 
        // will be stored in token variable and this env variable will be available across the framework
    })
})

// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })