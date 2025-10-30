import { Router } from 'express'; // Import Express Router to create route handlers
import { getNextId, products } from '../data/products.js'; // Import product data and ID generator function
import { validateProduct } from '../middleware/validateProduct.js'; // Import validation middleware

const router = Router(); // Create a new router instance for product routes

// GET /products -> list all products in the store
router.get('/', (req, res) => {
res.json(products); // Return the complete array of products as JSON
});

// GET /products/:id -> get one specific product by its ID
router.get('/:id', (req, res) => {
const id = Number(req.params.id); // Convert the ID parameter from string to number
const item = products.find(p => p.id === id); // Find the product with matching ID
if (!item) return res.status(404).json({ error: 'Product not found' }); // Return 404 if product doesn't exist
res.json(item); // Return the found product as JSON
});

// POST /products -> create a new product in the store
router.post('/', validateProduct, (req, res) => { // Use validation middleware before processing
const { name, price, inStock, category, tags, image, brand } = req.body; // Extract product data from request
const newProduct = { // Create a new product object
id: getNextId(), // Generate a unique ID for the new product
name: name.trim(), // Remove whitespace from name
price, // Set the product price
inStock, // Set availability status
category: category.trim(), // Remove whitespace from category
tags, // Set product tags
createdAt: new Date().toISOString(), // Set creation timestamp
image: image || undefined, // Set image URL if provided
brand: brand || undefined // Set brand if provided
};
products.push(newProduct); // Add the new product to the products array
res.status(201).json(newProduct); // Return 201 Created status with the new product
});

// PUT /products/:id -> update an existing product (full replace of fields except id/createdAt)
router.put('/:id', validateProduct, (req, res) => { // Use validation middleware before processing
const id = Number(req.params.id); // Convert the ID parameter from string to number
const index = products.findIndex(p => p.id === id); // Find the index of the product to update
if (index === -1) return res.status(404).json({ error: 'Product not found' }); // Return 404 if product doesn't exist

const { name, price, inStock, category, tags, image, brand } = req.body; // Extract updated data
const existing = products[index]; // Get the existing product

const updated = { // Create updated product object
...existing, // Keep all existing properties
name: name.trim(), // Update name (trimmed)
price, // Update price
inStock, // Update availability
category: category.trim(), // Update category (trimmed)
tags, // Update tags
image: image || existing.image, // Update image or keep existing
brand: brand || existing.brand // Update brand or keep existing
};

products[index] = updated; // Replace the product in the array
res.json(updated); // Return the updated product
});

// DELETE /products/:id -> delete a product by its ID
router.delete('/:id', (req, res) => {
const id = Number(req.params.id); // Convert the ID parameter from string to number
const index = products.findIndex(p => p.id === id); // Find the index of the product to delete
if (index === -1) return res.status(404).json({ error: 'Product not found' }); // Return 404 if product doesn't exist

const removed = products.splice(index, 1)[0]; // Remove the product from the array
res.json({ deleted: removed }); // Return the deleted product
});

export default router;