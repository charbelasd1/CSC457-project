import { Router } from 'express';
import { getNextId, products } from '../data/products.js';
import { validateProduct } from '../middleware/validateProduct.js';

const router = Router();

// GET /products -> list all
router.get('/', (req, res) => {
res.json(products);
});

// GET /products/:id -> get one by id
router.get('/:id', (req, res) => {
const id = Number(req.params.id);
const item = products.find(p => p.id === id);
if (!item) return res.status(404).json({ error: 'Product not found' });
res.json(item);
});

// POST /products -> create new
router.post('/', validateProduct, (req, res) => {
const { name, price, inStock, category, tags, image, brand } = req.body;
const newProduct = {
id: getNextId(),
name: name.trim(),
price,
inStock,
category: category.trim(),
tags,
createdAt: new Date().toISOString(),
image: image || undefined,
brand: brand || undefined
};
products.push(newProduct);
res.status(201).json(newProduct);
});

// PUT /products/:id -> update existing (full replace of fields except id/createdAt)
router.put('/:id', validateProduct, (req, res) => {
const id = Number(req.params.id);
const index = products.findIndex(p => p.id === id);
if (index === -1) return res.status(404).json({ error: 'Product not found' });

const { name, price, inStock, category, tags, image, brand } = req.body;
const existing = products[index];

const updated = {
...existing,
name: name.trim(),
price,
inStock,
category: category.trim(),
tags,
image: image || existing.image,
brand: brand || existing.brand
};

products[index] = updated;
res.json(updated);
});

// DELETE /products/:id -> delete by id
router.delete('/:id', (req, res) => {
const id = Number(req.params.id);
const index = products.findIndex(p => p.id === id);
if (index === -1) return res.status(404).json({ error: 'Product not found' });

const removed = products.splice(index, 1)[0];
res.json({ deleted: removed });
});

export default router;