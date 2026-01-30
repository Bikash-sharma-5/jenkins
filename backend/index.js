const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// GET /health - For Kubernetes Liveness/Readiness probes
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'UP', timestamp: new Date() });
});

// GET /products - Mock data
app.get('/products', (req, res) => {
    res.json([
        { id: 1, name: "DevOps Handbook", price: 29.99 },
        { id: 2, name: "Docker Deep Dive", price: 24.99 }
    ]);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});