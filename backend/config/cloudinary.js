const cloudinary = require('cloudinary').v2

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME?.trim(),
  api_key: process.env.CLOUDINARY_API_KEY?.trim(),
  api_secret: process.env.CLOUDINARY_API_SECRET?.trim(),
})

console.log('Cloudinary Config Check:', {
  cloudNameLoaded: !!process.env.CLOUDINARY_CLOUD_NAME,
  apiKeyLoaded: !!process.env.CLOUDINARY_API_KEY,
  apiSecretLoaded: !!process.env.CLOUDINARY_API_SECRET,
})

cloudinary.api.ping()
  .then((result) => {
    console.log('Cloudinary Connection Success:', result)
  })
  .catch((error) => {
    console.log('Cloudinary Connection Failed:', error.message)
  })

module.exports = cloudinary