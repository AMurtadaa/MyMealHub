// seedOwner.js
require('dotenv').config()
const mongoose = require('mongoose')
const Restaurant = require('./models/Restaurant')

async function addOwner() {
  // connect to your DB
  await mongoose.connect(process.env.MONGO_URI, { 
    useNewUrlParser: true, 
    useUnifiedTopology: true 
  })

  const ownerId = '682e0a889697d56f68f13623'
  const result = await Restaurant.updateMany(
    {},
    { $set: { owner: ownerId } }
  )

  console.log(`Matched ${result.matchedCount} docs, Modified ${result.modifiedCount} docs`)
  await mongoose.disconnect()
}

addOwner().catch(err => {
  console.error(err)
  mongoose.disconnect()
})
