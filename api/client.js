const axios = require('axios')
require('dotenv').config()

const BASE_URL = process.env.BASE_URL || 'https://gorest.co.in/public/v2'
const TOKEN = process.env.GOREST_TOKEN

const client = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: TOKEN ? `Bearer ${TOKEN}` : undefined,
    'Content-Type': 'application/json'
  },
  validateStatus: () => true
})

module.exports = client
