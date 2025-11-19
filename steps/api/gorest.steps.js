const { Given, When, Then } = require('@cucumber/cucumber')
const { expect } = require('chai')
const client = require('../../api/client')
const { randomUUID } = require('crypto')

let createdUser = null

// ------------------ TOKEN CHECK ------------------
Given('I have a valid GoRest token', function () {
  if (!process.env.GOREST_TOKEN) {
    throw new Error('GOREST_TOKEN not set')
  }
})

// ------------------ CREATE USER ------------------
When('I create a new user with random data', async function () {
  const unique = randomUUID().slice(0, 8)
  const payload = {
    name: `Test User ${unique}`,
    email: `testuser.${unique}@example.com`,
    gender: 'male',
    status: 'active'
  }

  const res = await client.post('/users', payload)
  console.log("🔍 CREATE RESPONSE:", res.status, res.data)

  expect([200, 201]).to.include(res.status)

  createdUser = res.data
})

Then('the user resource should be created', function () {
  console.log("🔍 CREATED USER OBJECT:", createdUser)
  expect(createdUser).to.have.property('id')
})

// ------------------ GET USER ------------------
Then('I can retrieve the user by id', async function () {
  const res = await client.get(`/users/${createdUser.id}`)
  console.log("🔍 GET RESPONSE:", res.status, res.data)

  expect(res.status).to.equal(200)
  expect(res.data).to.have.property('email', createdUser.email)
})

// ------------------ PRE-CREATE USER FOR UPDATE ------------------
Given('I created a user', async function () {
  const unique = randomUUID().slice(0, 8)
  const payload = {
    name: `ToUpdate ${unique}`,
    email: `toupdate.${unique}@example.com`,
    gender: 'female',
    status: 'active'
  }

  const res = await client.post('/users', payload)
  console.log("🔍 PRE-CREATE RESPONSE:", res.status, res.data)

  expect([200, 201]).to.include(res.status)

  createdUser = res.data
})

// ------------------ UPDATE USER ------------------
When("I update the user's name", async function () {
  const newName = createdUser.name + ' Updated'

  const res = await client.patch(`/users/${createdUser.id}`, { name: newName })
  console.log("🔍 UPDATE RESPONSE:", res.status, res.data)

  expect([200, 201]).to.include(res.status)

  createdUser = res.data
})

// ------------------ VERIFY UPDATED NAME ------------------
Then('the updated name should be saved', async function () {
  const res = await client.get(`/users/${createdUser.id}`)
  console.log("🔍 GET UPDATED RESPONSE:", res.status, res.data)

  expect(res.status).to.equal(200)
  expect(res.data.name).to.equal(createdUser.name)
})
