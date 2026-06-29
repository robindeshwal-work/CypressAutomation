//  This beforeEach hook is written in separate file, but it will be invoked for each and every 
// test case (given,when,then etc) of all step definition files which are in same folder

beforeEach(()=>
    {
        cy.fixture('example').then(function(data)
        {
    this.data=data
        })
    });