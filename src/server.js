const express = require('express');
const { Pool } = require('pg');
const client = require('prom-client');

const app = express();

const pool = new Pool({
    user: process.env.POSTGRES_USER,
    host: process.env.DB_HOST,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
    port: 5432
});

// Prometheus metrics
client.collectDefaultMetrics();

const httpRequestsTotal = new client.Counter({
    name: 'http_requests_total',
    help: 'Total number of HTTP requests',
    labelNames: ['method', 'route', 'status_code']
});

// Request monitoring
app.use((req, res, next) => {
    if (req.path === '/metrics') return next();

    res.on('finish', () => {
        const route = req.route ? req.route.path : req.path;

        httpRequestsTotal.inc({
            method: req.method,
            route: route,
            status_code: res.statusCode
        });
    });

    next();
});

// Home route
app.get('/', (req, res) => {
    res.send('Docker Web Application is Running!');
});

// Health check
app.get('/health', (req, res) => {
    res.status(200).send('Healthy');
});

// Database connection
app.get('/db', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');

        res.json({
            message: 'PostgreSQL Connected Successfully!',
            time: result.rows[0].now
        });
    } catch (error) {
        console.error('Database error:', error.message);
        res.status(500).send('Database connection failed');
    }
});

// Prometheus metrics endpoint
app.get('/metrics', async (req, res) => {
    res.set('Content-Type', client.register.contentType);
    res.end(await client.register.metrics());
});

// Start server
if (require.main === module) {
    app.listen(3000, '0.0.0.0', () => {
        console.log('Server running on port 3000');
    });
}

module.exports = app;