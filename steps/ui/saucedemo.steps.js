const { Given, When, Then, Before, After } = require('@cucumber/cucumber')
const { expect } = require('chai')
const playwright = require('playwright')
const LoginPage = require('../../pages/loginPage')
const InventoryPage = require('../../pages/inventoryPage')
const CartPage = require('../../pages/cartPage')
const CheckoutPage = require('../../pages/checkoutPage')
require('dotenv').config()

let browser, context, page
let loginPage, inventoryPage, cartPage, checkoutPage

Before(async function(){
  const browserName = process.env.BROWSER || 'chromium'
  browser = await playwright[browserName].launch({ headless: true })
  context = await browser.newContext()
  page = await context.newPage()
  loginPage = new LoginPage(page)
  inventoryPage = new InventoryPage(page)
  cartPage = new CartPage(page)
  checkoutPage = new CheckoutPage(page)
})

After(async function(){
  await browser.close()
})

Given('I open the Saucedemo homepage', async function(){
  await loginPage.goto()
})

Given('I login with standard user', async function(){
  await loginPage.login()
  await page.waitForSelector('.inventory_list')
})

When('I sort products by {string}', async function(option){
  await inventoryPage.selectSort(option)
})

Then('products should be sorted ascending by price', async function(){
  const prices = await inventoryPage.getAllPrices()
  const sorted = [...prices].sort((a,b)=>a-b)
  expect(prices).to.deep.equal(sorted)
})

Given('I add product {string} to the cart', async function(name){
  await inventoryPage.addProductToCart(name)
})

Given('I go to the cart', async function(){
  await inventoryPage.goToCart()
})

When('I checkout with first name {string} last name {string} postal code {string}', async function(first, last, postal){
  await cartPage.checkout()
  await checkoutPage.fillInfo(first, last, postal)
  await checkoutPage.finish()
})

Then('I should see order confirmation', async function(){
  const visible = await checkoutPage.isConfirmationVisible()
  expect(visible).to.equal(true)
})
