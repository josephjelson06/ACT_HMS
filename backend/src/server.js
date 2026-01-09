const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 8000;
const morgan = require('morgan');

// Middleware
app.use(cors());
app.use(morgan('dev')); // Log requests to console
app.use(bodyParser.json());

// Database Connection
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

pool.connect((err, client, release) => {
    if (err) {
        return console.error('Error acquiring client', err.stack);
    }
    console.log('Connected to PostgreSQL database');
    release();
});

const authRoutes = require('./routes/authRoutes');
const tenantRoutes = require('./routes/tenantRoutes');
const configRoutes = require('./routes/configRoutes');
const hrRoutes = require('./routes/hrRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const aiRoutes = require('./routes/aiRoutes');
const opsRoutes = require('./routes/opsRoutes');

const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./config/swagger');

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/admin', tenantRoutes);
app.use('/api/v1/config', configRoutes);
app.use('/api/v1/hr', hrRoutes);
app.use('/api/v1/ai', aiRoutes);
app.use('/api/v1/ops', opsRoutes);
app.use('/api/v1', bookingRoutes);

// Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

app.get('/api/health', (req, res) => {
    res.json({ status: 'UP', timestamp: new Date() });
});

// Start Server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
