class InventoryPage {
  constructor(page){ this.page = page }
  async selectSort(optionText){
    await this.page.selectOption('.product_sort_container', { label: optionText })
  }
  async getAllPrices(){
    const nodes = await this.page.$$('.inventory_item_price')
    const prices = []
    for(const n of nodes){
      const text = await n.textContent()
      prices.push(parseFloat(text.replace('$','')))
    }
    return prices
  }
  async addProductToCart(productName){
    const item = this.page.locator('.inventory_item', { hasText: productName })
    await item.locator('button:has-text("Add to cart")').click()
  }
  async goToCart(){ await this.page.click('.shopping_cart_link') }
}
module.exports = InventoryPage
