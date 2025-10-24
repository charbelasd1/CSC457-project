// Basic input validation for Product payloads

export function validateProduct(req, res, next) {
    const { name, price, inStock, category, tags } = req.body;
    
    // Check required fields
    if (typeof name !== 'string' || name.trim().length === 0) {
    return res.status(400).json({ error: 'name is required (string)' });
    }
    if (typeof price !== 'number' || Number.isNaN(price)) {
    return res.status(400).json({ error: 'price is required (number)' });
    }
    if (typeof inStock !== 'boolean') {
    return res.status(400).json({ error: 'inStock is required (boolean)' });
    }
    if (typeof category !== 'string' || category.trim().length === 0) {
    return res.status(400).json({ error: 'category is required (string)' });
    }
    if (!Array.isArray(tags)) {
    return res.status(400).json({ error: 'tags is required (array of strings)' });
    }
    
    // Optional: sanitize strings in tags
    req.body.tags = tags.map(t => String(t));
    
    next();
    }
