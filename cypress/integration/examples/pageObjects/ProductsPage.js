class Products
{
    getProductName()
    {
        return cy.get('h4.card-title');
    }

    getAddToCartBtn()
    {
        return cy.get('button.btn.btn-info');
    }

    getCheckoutBtn()
    {
        return cy.contains('Checkout');
    }

}
export default Products;