const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const { connectDB } = require('./config/db');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Swagger UI Route for interactive API testing
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// API Routes
app.use('/api', require('./routes/status'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/trips', require('./routes/tripRoutes'));
app.use('/api/logistics', require('./routes/logisticsRoutes'));


// Root Endpoint
app.get('/', (req, res) => {
  res.send('SmartTrip Architect API Backend is running. Access API testing console at /api-docs');
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Serwer działa na porcie ${PORT}`);
  console.log(`📑 Konsola testowania Swagger UI dostępna pod: http://localhost:${PORT}/api-docs`);
});
