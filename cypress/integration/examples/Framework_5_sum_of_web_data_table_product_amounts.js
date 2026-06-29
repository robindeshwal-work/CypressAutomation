// <reference types ="Cypress"/>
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
        homepage.getShopTab().click()   // click on Shop link
        // cy.pause() // It will pause the execution for you to debug or something
        this.data.productName.forEach(function(element)
        {
                cy.SelectProduct(element)
        });
       
        productpage.getCheckoutBtn().click()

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