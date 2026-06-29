class Submission
{
    getCountryTextBox()
    {
        return cy.get('#country');
    }

    getCountryName()
    {
        return cy.get('.suggestions > ul > li > a');
    }

    getAgreeCheckbox()
    {
        return cy.get('.checkbox')
    }

    getPurchaseBtn()
    {
        return cy.get('.ng-untouched > .btn');
    }

    getAlertText()
    {
        return cy.get('.alert');
    }
}

export default Submission;