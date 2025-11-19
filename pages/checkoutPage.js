class CheckoutPage {
  constructor(page){ this.page = page }
  async fillInfo(first, last, postal){
    await this.page.fill('#first-name', first)
    await this.page.fill('#last-name', last)
    await this.page.fill('#postal-code', postal)
    await this.page.click('#continue')
  }
  async finish(){ await this.page.click('#finish') }
  async isConfirmationVisible(){
    return await this.page.isVisible('.complete-header')
  }
}
module.exports = CheckoutPage
