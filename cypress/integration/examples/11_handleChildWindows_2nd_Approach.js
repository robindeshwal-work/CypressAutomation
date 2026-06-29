/// <reference types ="Cypress" />

describe ("My 8th test Suite", function()
{
    it("My 8th test case", function()
    {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/#/");
        cy.get('#opentab').then(function(e1)
        {
            const url= e1.prop('href') //href url is https://www.qaclickacademy.com
            cy.visit(url)
            // Now we need to click on about us on QAclickacademey website

            cy.origin(url, () =>
                {
                    cy.get("div.sub-menu-bar a[href*='about']").click()
                })
        })
    })
})