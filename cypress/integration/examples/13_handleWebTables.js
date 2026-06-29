/// <reference types ="Cypress" />

describe ("My 10th test Suite", function()
{
    it("My 10th test case", function()
    {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/#/")
        cy.get('tr td:nth-child(2)').each(($e1, index, $list) =>
            {
                const courseText=$e1.text()
                if(courseText.includes("Python"))
                    {
                        cy.get("tr td:nth-child(2)").eq(index).next().then(function(price)
                        {
                            const priceText=price.text()
                            expect(priceText).to.equal('25')                    
                        })
                    }
            })
    })
})
