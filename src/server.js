const express = require('express');
const { Pool } = require('pg');

const app = express();

const pool = new Pool({
    user: process.env.POSTGRES_USER,
    host: process.env.DB_HOST,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
    port: 5432
});

app.get('/', (req, res) => {
    res.send('Docker Web Application is Running!');
});

app.get('/health', (req, res) => {
    res.status(200).send('Healthy');
});

app.get('/db', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');
        res.json({
            message: 'PostgreSQL Connected Successfully!',
            time: result.rows[0].now
        });
    } catch (error) {
        res.status(500).send('Database connection failed');
    }
});

if (require.main === module) {
    app.listen(3000, '0.0.0.0', () => {
        console.log('Server running on port 3000');
    });
}

module.exports = app;