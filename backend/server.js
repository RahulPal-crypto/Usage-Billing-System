const http = require('http');
const mongoose = require('mongoose');
const connectDb = require('./src/config/db');
const { sendJson, readJsonBody } = require('./src/utils/http');
const userRoutes = require('./src/routes/userRoutes');
const resourceRoutes = require('./src/routes/resourceRoutes');
const usageRoutes = require('./src/routes/usageRoutes');
const billRoutes = require('./src/routes/billRoutes');

const PORT = Number(process.env.PORT || 5000);

const server = http.createServer(async (req, res) => {
    if (req.method === 'OPTIONS') {
        res.writeHead(204, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
        });
        return res.end();
    }

    res.status = (code) => ({
        json: (data) => sendJson(res, code, data),
    });

    try {
        req.body = req.method === 'POST' || req.method === 'PUT' ? await readJsonBody(req) : {};
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }

    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const path = url.pathname;

    if (req.method === 'GET' && path === '/api/health') {
        const connected = mongoose.connection.readyState === 1;
        return res.status(connected ? 200 : 500).json({
            status: connected ? 'OK' : 'ERROR',
            database: connected ? 'mongodb connected' : 'disconnected',
        });
    }

    if (userRoutes(req, res, path)) return;
    if (resourceRoutes(req, res, path)) return;
    if (usageRoutes(req, res, path, url.searchParams)) return;
    if (billRoutes(req, res, path)) return;

    res.status(404).json({ message: `Route not found: ${req.method} ${path}` });
});

connectDb()
    .then(() => {
        server.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Failed to connect to MongoDB:', error.message);
        process.exit(1);
    });
