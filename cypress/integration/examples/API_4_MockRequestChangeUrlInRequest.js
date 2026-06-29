/// <reference types ="Cypress" />

describe('Mock API respons', function()
{
    it('Mock response',function()
    {
        cy.visit("https://rahulshettyacademy.com/angularAppdemo/")
        // To Mock request, use below syntax of cypress intercept
        // cy.intercept(method, url, routeHandler?)
        cy.intercept('GET',"https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=shetty",
            (req) =>
            {
                req.url="https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=malhotra"
            
                req.continue((res) =>
                {   
                    // expect(res.statusCode).to.equal(403)
                })
            }
        ).as("dummyURL")// It will take the objects of intercept in dummmuURL
        cy.get("button[class='btn btn-primary']").click()
        cy.wait('@dummyURL')    
    })
})