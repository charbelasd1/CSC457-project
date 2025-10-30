import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import morgan from 'morgan';
import contactRouter from './routes/contact.js';
import productsRouter from './routes/products.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Health check
app.get('/', (req, res) => {
res.json({
name: 'ISHTARI-E - Modern Gadgets Store ',
status: 'OK',
version: '2.0.0',
docs: '/products',
description: 'A Store Thats serves Hapiness'
});
});

// Routes
app.use('/products', productsRouter);
app.use('/contact', contactRouter);

// 404 handler
app.use((req, res, next) => {
res.status(404).json({ error: 'Not Found' });
});

// Error handler
app.use((err, req, res, next) => {
console.error(err);
res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

app.listen(PORT, () => {
console.log(`\n✅ Server running on http://localhost:${PORT}`);
});