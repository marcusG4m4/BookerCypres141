// bibliotecas / imports

import booking from '../fixtures/booking.json'

  describe ('Booker API', () => {

    before('Create Token', () =>{
       cy.createToken()
    }) // termina before

    it('Create Booking', () => {
      cy.request({
        method:'POST',
        url:'/booking',
        body: booking
      }).then(({ status, body}) => {
        expect(status).to.eq(200)
        Cypress.env('bookingid', body.bookingid)
        expect(body.booking.firstname).to.eq('Marcus')
        expect(body.booking.lastname).to.eq('Gama')
        expect(body.booking.totalprice).to.eq(600)
        expect(body.booking.depositpaid).to.eq(true)
        expect(body.booking.bookingdates.checkin).to.eq('2025-10-25')
        expect(body.booking.bookingdates.checkout).to.eq('2025-10-30')
        expect(body.booking.additionalneeds).to.eq('Breakfast')

      }) // termina cy

    }) // termina o POST

    it('Delete Booking', () => {
      cy.request({
        method: 'DELETE',
        url: `/booking/${Cypress.env('bookingid')}`,
        headers: {
          Cookie: `token=${Cypress.env('token')}`
        }
      }).then(({ status }) => {
        expect(status).to.eq(201)
      })
    })

  }) // termina describe