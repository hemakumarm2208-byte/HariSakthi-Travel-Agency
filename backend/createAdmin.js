const dns = require('dns')
dns.setServers(['8.8.8.8', '8.8.4.4'])

require('dotenv').config()

const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const User = require('./models/User')

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)

    const existing = await User.findOne({
      email: process.env.ADMIN_EMAIL,
    })

    if (existing) {
      console.log('This email is already registered. No changes made.')
      return
    }

    const hashedPassword = await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      12
    )

    await User.create({
      name: 'Travel Agency Admin',
      email: process.env.ADMIN_EMAIL,
      password: hashedPassword,
      role: 'admin',
    })

    console.log('Admin account created successfully!')
  } catch (error) {
    console.error('Admin creation failed:', error.message)
  } finally {
    await mongoose.disconnect()
  }
}

createAdmin()
