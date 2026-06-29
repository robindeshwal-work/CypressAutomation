class HomePage
{
    getNameEditBox()
    {
        return cy.get('input[name="name"]:nth-child(2)');
    }

    getTwoWayDataBinding()
    {
        return cy.get(':nth-child(4) > .ng-untouched');
    }

    getGender()
    {
        return cy.get('select');
    }

    getEntrepreneurRadioBtn()
    {
        return cy.get('#inlineRadio3');
    }

    getShopTab()
    {
        return cy.get(':nth-child(2) > a.nav-link');
    }

}

export default HomePage;