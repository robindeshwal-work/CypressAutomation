/// <reference types ="Cypress" />

describe('Validate API response', function()
{
    it('Validate API response',function()
    {       
        cy.request('POST','http://216.10.245.166/Library/Addbook.php',
            {
                "name": "Cypress and javascript",
                "isbn": "abcdedsfsf",
                "aisle": "1234dff",
                "author": "Robin"
            }).then(function(response)
            {
                expect(response.body).to.have.property("Msg","successfully added")
                expect(response.status).to.eq(200)
            }    
        )
    })
})