import cors from 'cors'; // Import CORS middleware to allow cross-origin requests from frontend
import dotenv from 'dotenv'; // Import dotenv to load environment variables from .env file
import express from 'express'; // Import Express framework to create the web server
import morgan from 'morgan'; // Import Morgan for HTTP request logging
import contactRouter from './routes/contact.js'; // Import contact form route handlers
import productsRouter from './routes/products.js'; // Import product management route handlers

dotenv.config(); // Load environment variables from .env file into process.env

const app = express(); // Create a new Express application
const PORT = process.env.PORT || 4000; // Set server port from environment or default to 4000

// Middleware - Functions that process requests before they reach route handlers
app.use(cors()); // Enable CORS to allow frontend to communicate with backend
app.use(express.json()); // Parse JSON request bodies
app.use(morgan('dev')); // Log HTTP requests in development format

// Health check - Root endpoint to verify API is running
app.get('/', (req, res) => {
res.json({
name: 'ISHTARI-E - Modern Gadgets Store ', // Store name
status: 'OK', // API status
version: '2.0.0', // API version
docs: '/products', // Link to API documentation
description: 'A Store Thats serves Hapiness' // Store description
});
});

// Routes - Register route handlers for different API endpoints
app.use('/products', productsRouter); // All /products requests go to productsRouter
app.use('/contact', contactRouter); // All /contact requests go to contactRouter

// 404 handler - Catch requests to undefined routes
app.use((req, res, next) => {
res.status(404).json({ error: 'Not Found' }); // Return 404 status with error message
});

// Error handler - Global error handling middleware
app.use((err, req, res, next) => {
console.error(err); // Log error to console
res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' }); // Return error response
});

app.listen(PORT, () => { // Start the server on the specified port
console.log(`\n✅ Server running on http://localhost:${PORT}`); // Log server start message
});