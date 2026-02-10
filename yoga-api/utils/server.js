require('dotenv').config();
const express = require('express');
const cors = require('cors');
const routes = require('../routes');

const app = express();

// Security: Enable CORS
app.use(cors());

// Middleware to parse JSON in request body
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Health check endpoint (DEVE vir antes das rotas!)
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        service: 'Yoga API'
    });
});

// Use defined routes
app.use(routes);

// Global error handling middleware
app.use((error, req, res, next) => {
    console.error('Global Error Handler:', error);

    if (error.name === 'ValidationError') {
        return res.status(400).json({
            error: 'Validation Error',
            details: error.message
        });
    }

    if (error.name === 'JsonWebTokenError') {
        return res.status(401).json({
            error: 'Invalid Token'
        });
    }

    return res.status(500).json({
        error: 'Internal Server Error',
        message: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
});

// 404 handler for undefined routes
app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found',
        path: req.url,
        method: req.method
    });
});

// Server port configuration
const PORT = process.env.PORT || 3333;

app.listen(PORT, () => {
    console.log(`🚀 Servidor Yoga API ativo em http://localhost:${PORT}`);
    console.log(`📡 Health check: http://localhost:${PORT}/health`);
    console.log(`🌱 Ambiente: ${process.env.NODE_ENV || 'development'}`);
});