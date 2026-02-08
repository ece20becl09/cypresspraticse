describe("This is the full work flow of cypress video number 28", () => {
    it("Automating a full workflow using cypress", () => {

        const productName = "Nokia Edge"

        cy.visit('https://rahulshettyacademy.com/loginpagePractise/')

        cy.get('#username').type("rahulshettyacademy")
        cy.get('#password').type("learning")
        cy.get('#terms').check().should('be.checked')

        cy.contains("Sign In").click()

        cy.contains("Shop Name").should('be.visible')
        cy.get('app-card').should('have.length', 4)

        // Filter product and add to cart
        cy.get('app-card')
            .filter(`:contains("${productName}")`)
            .then($element => {
                cy.wrap($element).should('have.length', 1)
                cy.wrap($element).contains('button', 'Add').click()
            })

        //it wiil click by default first element if multiple elements are found
        cy.get('app-card').eq(0).contains('button', 'Add').click()

        //after adding products to cart click on checkout button if the item is present in the cart or not
        cy.contains('a', 'Checkout').click()

        //after adding the item in the cart check if the item is not more than 2000 acocridg for the requirement using assertion
        let sum = 0
        cy.get('tr td :nth-child(4) strong')
            .each($el => {

                //if any space is there it will cut it in the beginning and give only the number

                const amount = Number($el.text().split(" ")[1].trim())
                sum = sum + amount //65000 + 100000

            }).then(function () {

                //assertion that sum of the two element is not more than 200000
                expect(sum).to.be.lessThan(200000)
            })


    })
})
