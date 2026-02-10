const express = require('express');
const cors = require('cors');
const routes = require('../routes/index');

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        service: 'Yoga API'
    });
});

app.use(routes);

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

app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found',
        path: req.url,
        method: req.method
    });
});

const PORT = process.env.PORT || 3333;

app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📡 Health check: http://localhost:${PORT}/health`);
    console.log(`🌱 Environment: ${process.env.NODE_ENV || 'development'}`);
});