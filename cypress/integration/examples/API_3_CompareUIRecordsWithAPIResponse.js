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
        // The below line will retrieve mock response in variable "bookRetrievals" 
        // and "bookRetrievals" will have 2 components - request, response
        cy.wait('@bookRetrievals').then(({request, response}) =>

        {
            cy.get('tr').should('have.length',response.body.length+1)
            // For above line, on UI, there will be 2 rows, one actual book row, and one header,
            //  so that is why it is asserted with length+1
        }

        )
        cy.get('p').should('have.text','Oops only 1 Book available')
    })
})