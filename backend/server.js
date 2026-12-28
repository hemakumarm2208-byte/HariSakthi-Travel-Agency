const dns = require('dns')
dns.setServers(['8.8.8.8', '8.8.4.4'])

require('dotenv').config()
const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')
const authRoutes = require('./routes/authRoutes')
const packageRoutes = require('./routes/packageRoutes')
const bookingRoutes = require('./routes/bookingRoutes')
const customerRoutes = require('./routes/customerRoutes')
const contactRoutes = require('./routes/contactRoutes')
const vehicleRoutes = require('./routes/vehicleRoutes')
const reviewRoutes = require('./routes/reviewRoutes')
const aiRoutes = require('./routes/aiRoutes')

const app = express()

app.use(cors())
app.use(express.json({ limit: '10kb' }))

app.use('/api/auth', authRoutes)
app.use('/api/packages', packageRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/customers', customerRoutes)
app.use('/api/contact', contactRoutes)
app.use('/api/vehicles', vehicleRoutes)
app.use('/api/reviews', reviewRoutes)
app.use('/api/ai', aiRoutes)

app.get('/', (req, res) => {
  res.send('Travel Agency API is running!')
})

const PORT = process.env.PORT || 5000

const startServer = async () => {
  try {
    await connectDB()

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Server startup failed:', error.message)
  }
}

startServer()