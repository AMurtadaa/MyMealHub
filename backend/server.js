require('dotenv').config()
const express = require('express')
const app = express()
const path = require('path')
require('dotenv').config()
const connectDB = require('./config/dbConfig')
const cors = require('cors')
const corsOptions = require('./config/corsOption')
const mongoose = require('mongoose')
const PORT = process.env.PORT || 3500

console.log(process.env.NODE_ENV)

connectDB()

app.use(cors(corsOptions))

app.use(express.static(path.join(__dirname, 'public')))

app.use(express.json());

app.use('/', require('./routes/root'))

app.use('/reviews', require('./routes/review'))

app.use('/menu', require('./routes/menu'))

app.use('/api/orders', require('./routes/order'));

app.use('/restaurant', require('./routes/restaurant'))

app.use('/cart', require('./routes/cart'))

app.use('/user', require('./routes/user'))

app.use((req, res) => {
  res.status(404);

  if (req.accepts('html')) {
    return res.sendFile(path.join(__dirname, 'views', '404.html'));
  }

  if (req.accepts('json')) {
    return res.json({ message: '404 Not Found' });
  }

  res.type('txt').send('404 Not Found');
});

mongoose.connection.once('open', () => {
  console.log('Connected to MongoDB')
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
})
