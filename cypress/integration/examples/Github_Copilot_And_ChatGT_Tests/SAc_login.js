describe('Login Test', () => {
    it('should enter login credentials', () => {
        // cy.visit('https://si2.schwabinstitutional.com/')
        cy.visit('https://si2cert.dev.schwab.tech/SI2/Home/default.aspx')


        // cy.get('#txtLoginId').type('robin.deshwal.csc')
        cy.get('#loginIdInput').type('ngsc_qa23')
        cy.get('#passwordInput').type('new2pass')

        cy.get('#continueBtnText').click();
    })
})
