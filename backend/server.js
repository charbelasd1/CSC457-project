import cors from 'cors';
import express from 'express';
import morgan from 'morgan';
import productsRouter from './routes/products.js';
import contactRouter from './routes/contact.js';
import dotenv from 'dotenv';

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
name: 'TechHub - Modern Gadgets Store API',
status: 'OK',
version: '2.0.0',
docs: '/products',
description: 'Advanced tech gadgets store with rich product information'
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