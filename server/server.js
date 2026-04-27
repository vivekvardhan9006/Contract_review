const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
require('dotenv').config()
const mongoose = require('mongoose')

const authRoutes = require('./routes/auth')
const contractRoutes = require('./routes/contracts')
const uploadRoutes = require('./routes/uploads')

const app = express()
const PORT = process.env.PORT || 5000

// 🔐 Security middleware
app.use(helmet())
app.set('trust proxy', 1)

// 🌐 CORS configuration
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:3000',
    'http://localhost:5174',
    process.env.FRONTEND_URL // for deployed frontend
  ].filter(Boolean),
  credentials: true
}))

// 📦 Body parsers
app.use(express.json({ limit: '50mb' }))
app.use(express.urlencoded({ limit: '50mb', extended: true }))

// 🗄️ MongoDB connection
const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/contract-analyzer'

const { startCronJobs } = require('./cron')

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('✅ MongoDB connected successfully')
  
  // Initialize cron jobs
  startCronJobs()

  // 🚀 Start server only after DB connects
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`)
    console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`)
  })
})
.catch(err => {
  console.error('❌ MongoDB connection error:', err)
  process.exit(1)
})

// 📡 Routes
app.use('/api/auth', authRoutes)
app.use('/api/contracts', contractRoutes)
app.use('/api/uploads', uploadRoutes)

// ❤️ Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' })
})

// ❗ Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error'
  })
})