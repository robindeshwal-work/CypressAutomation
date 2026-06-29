describe('Mock API respons', function()
{
    it('Mock response',function()
    {
        cy.visit("https://rahulshettyacademy.com/angularAppdemo/")
        cy.intercept( // It takes argument requestObject, response object in json format
            {
                method: 'GET',
                url: 'https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=shetty'
            },
            {
                statusCode: 200,
                body: [
                    {
                        "book_name": "RestAssured with Java",
                        "isbn": "BSG",
                        "aisle": "2302"
                    }
                        ]
            }
        ).as('bookRetrievals')// It will take the objects of intercept in bookRetrievals
        cy.get("button[class='btn btn-primary']").click()
        cy.wait('@bookRetrievals')
        cy.get('p').should('have.text','Oops only 1 Book available')
    })
})