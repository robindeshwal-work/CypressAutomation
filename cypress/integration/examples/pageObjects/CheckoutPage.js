class Checkout
{
    getFinalCheckoutBtn()
    {
        return cy.get(':nth-child(5) > :nth-child(5) > .btn')
    }

    getProductsAmount()
    {
        return cy.get('tr td:nth-child(4) strong')
    }

    getTotalAmount()
    {
        return cy.get('h3 strong')
    }
}
export default Checkout;