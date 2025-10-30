// Tech Gadgets Store - Enhanced product dataset - This file contains all product data for the store
// Product shape with rich information: - Each product has the following structure
// {
// id: number, - Unique identifier for each product
// name: string, - Product name
// price: number, - Product price in USD
// inStock: boolean, - Whether the product is available for purchase
// category: string, - Product category (Smartphones, Laptops, etc.)
// tags: string[], - Array of keywords for product filtering and search
// createdAt: string (ISO date), - When the product was added to the database
// image: string, - URL to product image
// description: string, - Detailed product description
// specifications: object, - Technical specifications as key-value pairs
// rating: number, - Customer rating (0-5 scale)
// reviewCount: number, - Number of customer reviews
// stockLevel: number, - Quantity available in inventory
// brand: string, - Product manufacturer
// featured: boolean - Whether to highlight product on homepage
// }

let nextId = 11; // Counter for generating new product IDs when adding products

export const products = [ // Array containing all products in the store
{ 
  id: 1, // Unique product identifier used for database lookups
  name: 'iPhone 17 Pro Max', // Product name displayed to customers
  price: 2199.99, // Price in USD with decimal precision
  inStock: true, // Available for purchase (true = available, false = out of stock)
  category: 'Smartphones', // Product category for filtering and navigation
  tags: ['flagship', 'iOS', 'premium'], // Keywords for search functionality
  createdAt: new Date().toISOString(), // Timestamp when product was added (ISO format)
  image: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-17-pro-finish-select-202509-6-9inch-cosmicorange?wid=5120&hei=2880&fmt=webp&qlt=90&.v=NUNzdzNKR0FJbmhKWm5YamRHb05tUzkyK3hWak1ybHhtWDkwUXVINFc0RnVrUzFnTVVSUnNLVnZUWUMxNTBGaGhsQTdPYWVGbmdIenAvNE9qYmZVYVFDb1F2RTNvUEVHRkpGaGtOSVFHak5NTEhXRE11VU1QNVo2eDJsWlpuWHQyaWthYXpzcEpXMExJLy9GTE9wWkNn&traceId=1', // URL to product image
  description: 'The most advanced iPhone ever with titanium design, A17 Pro chip, and revolutionary camera system.', // Detailed product description
  specifications: { // Technical details as nested object
    display: '6.7" Super Retina XDR', // Screen specifications
    processor: 'A17 Pro', // CPU/chip information
    storage: '256GB', // Storage capacity
    camera: '48MP Main + 12MP Ultra Wide + 12MP Telephoto', // Camera details
    battery: 'Up to 29 hours video playback' // Battery life information
  },
  rating: 4.8, // Average customer rating (0-5 scale)
  reviewCount: 2847, // Number of customer reviews
  stockLevel: 15, // Quantity available in inventory
  brand: 'Apple', // Product manufacturer
  featured: true // Highlighted on homepage (true = featured)
},
{ 
  id: 2, 
  name: 'MacBook Pro 14"', 
  price: 1999.99, 
  inStock: true, 
  category: 'Laptops', 
  tags: ['professional', 'M3', 'creative'], 
  createdAt: new Date().toISOString(),
  image: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mbp14-spaceblack-select-202410?wid=904&hei=840&fmt=jpeg&qlt=90&.v=YnlWZDdpMFo0bUpJZnBpZjhKM2M3VGhTSEZFNjlmT2xUUDNBTjljV1BxWVk4UDMvOWNCVUEyZk1VN2FtQlpZWXZvdUZlR0V0VUdJSjBWaDVNVG95Yk15Y0c3T3Y4UWZwZExHUFdTUC9lN28',
  description: 'Supercharged by M3 Pro or M3 Max chip for relentless performance in pro workflows.',
  specifications: {
    display: '14.2" Liquid Retina XDR',
    processor: 'Apple M3 Pro',
    memory: '18GB Unified Memory',
    storage: '512GB SSD',
    battery: 'Up to 18 hours'
  },
  rating: 4.9,
  reviewCount: 1523,
  stockLevel: 8,
  brand: 'Apple',
  featured: true
},
{ 
  id: 3, 
  name: 'Samsung Galaxy S24 Ultra', 
  price: 1299.99, 
  inStock: false, 
  category: 'Smartphones', 
  tags: ['android', 'S-Pen', 'camera'], 
  createdAt: new Date().toISOString(),
  image: 'https://m.media-amazon.com/images/I/71WcjsOVOmL._AC_SX679_.jpg',
  description: 'Ultimate productivity powerhouse with built-in S Pen and advanced AI features.',
  specifications: {
    display: '6.8" Dynamic AMOLED 2X',
    processor: 'Snapdragon 8 Gen 3',
    storage: '256GB',
    camera: '200MP Main + 50MP Periscope + 12MP Ultra Wide + 10MP Telephoto',
    battery: '5000mAh'
  },
  rating: 4.7,
  reviewCount: 1892,
  stockLevel: 0,
  brand: 'Samsung',
  featured: false
},
{ 
  id: 4, 
  name: 'AirPods Pro (2nd Gen)', 
  price: 249.99, 
  inStock: true, 
  category: 'Audio', 
  tags: ['wireless', 'noise-cancelling', 'premium'], 
  createdAt: new Date().toISOString(),
  image: 'https://m.media-amazon.com/images/I/61SUj2aKoEL._AC_SX342_SY445_QL70_ML2_.jpg',
  description: 'Adaptive Audio with personalized Spatial Audio and next-level Active Noise Cancellation.',
  specifications: {
    driver: 'Custom high-excursion Apple driver',
    chip: 'H2 chip',
    battery: 'Up to 6 hours listening time',
    features: 'Active Noise Cancellation, Transparency mode',
    connectivity: 'Bluetooth 5.3'
  },
  rating: 4.6,
  reviewCount: 3421,
  stockLevel: 32,
  brand: 'Apple',
  featured: false
},
{ 
  id: 5, 
  name: 'Dell XPS 13 ', 
  price: 1399.99, 
  inStock: true, 
  category: 'Laptops', 
  tags: ['ultrabook', 'windows', 'portable'], 
  createdAt: new Date().toISOString(),
  image: 'https://m.media-amazon.com/images/I/81VRxCD5YAL._AC_SX300_SY300_QL70_ML2_.jpg',
  description: 'Premium ultrabook with stunning 13.4" display and cutting-edge performance.',
  specifications: {
    display: '13.4" OLED InfinityEdge',
    processor: 'Intel Core i7-1360P',
    memory: '16GB LPDDR5',
    storage: '512GB PCIe SSD',
    battery: 'Up to 12 hours'
  },
  rating: 4.5,
  reviewCount: 987,
  stockLevel: 12,
  brand: 'Dell',
  featured: false
},
{
  id: 6,
  name: 'iPad Pro 12.9"',
  price: 1099.99,
  inStock: true,
  category: 'Tablets',
  tags: ['creative', 'M2', 'professional'],
  createdAt: new Date().toISOString(),
  image: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-pro-model-select-gallery-1-202405?wid=5120&hei=2880&fmt=webp&qlt=90&.v=cXN0QTVTNDBtbGIzcy91THBPRThnNE5sSFgwakNWNmlhZ2d5NGpHdllWY09WV3R2ZHdZMXRzTjZIcWdMTlg4eUJQYkhSV3V1dC9oa0s5K3lqMGtUaFYrNkhvSzBtcy9ubWtTZUpaU0lsQ2R1Yy9kL1dQa3EzdWh4Nzk1ZnZTYWY&traceId=1',
  description: 'The ultimate iPad experience with M2 chip and Liquid Retina XDR display.',
  specifications: {
    display: '12.9" Liquid Retina XDR',
    processor: 'Apple M2',
    storage: '128GB',
    camera: '12MP Wide + 10MP Ultra Wide',
    connectivity: 'Wi-Fi 6E + 5G'
  },
  rating: 4.7,
  reviewCount: 1654,
  stockLevel: 18,
  brand: 'Apple',
  featured: true
},
{
  id: 7,
  name: 'Sony WH-1000XM5',
  price: 399.99,
  inStock: true,
  category: 'Audio',
  tags: ['headphones', 'noise-cancelling', 'premium'],
  createdAt: new Date().toISOString(),
  image: 'https://m.media-amazon.com/images/I/51aXvjzcukL._AC_SX679_.jpg',
  description: 'Industry-leading noise cancellation with exceptional sound quality and 30-hour battery life.',
  specifications: {
    driver: '30mm driver unit',
    frequency: '4Hz-40kHz',
    battery: 'Up to 30 hours',
    features: 'Adaptive Sound Control, Quick Attention mode',
    connectivity: 'Bluetooth 5.2, NFC'
  },
  rating: 4.8,
  reviewCount: 2156,
  stockLevel: 25,
  brand: 'Sony',
  featured: false
},
{
  id: 8,
  name: 'Nintendo Switch OLED',
  price: 349.99,
  inStock: true,
  category: 'Gaming',
  tags: ['console', 'portable', 'family'],
  createdAt: new Date().toISOString(),
  image: 'https://m.media-amazon.com/images/I/416Nnly5XXL._SX342_SY445_QL70_ML2_.jpg',
  description: 'Enhanced Nintendo Switch with vibrant 7-inch OLED screen and improved audio.',
  specifications: {
    display: '7" OLED Multi-touch',
    storage: '64GB internal',
    battery: '4.5-9 hours',
    connectivity: 'Wi-Fi, Bluetooth 4.1',
    modes: 'TV, Tabletop, Handheld'
  },
  rating: 4.6,
  reviewCount: 3892,
  stockLevel: 22,
  brand: 'Nintendo',
  featured: false
},
{
  id: 9,
  name: 'Apple Watch Series 9',
  price: 399.99,
  inStock: true,
  category: 'Wearables',
  tags: ['smartwatch', 'fitness', 'health'],
  createdAt: new Date().toISOString(),
  image: 'https://m.media-amazon.com/images/I/61QHnr7DrQL._AC_SY879_.jpg',
  description: 'Most advanced Apple Watch with S9 chip, Double Tap gesture, and comprehensive health tracking.',
  specifications: {
    display: '45mm Always-On Retina',
    processor: 'S9 SiP',
    storage: '64GB',
    battery: 'Up to 18 hours',
    features: 'ECG, Blood Oxygen, Temperature sensing'
  },
  rating: 4.7,
  reviewCount: 2743,
  stockLevel: 28,
  brand: 'Apple',
  featured: true
},
{
  id: 10,
  name: 'Iphone 14',
  price: 999.99,
  inStock: true,
  category: 'Smartphones',
  tags: ['Iphone', 'AI', 'photography'],
  createdAt: new Date().toISOString(),
  image: 'https://m.media-amazon.com/images/I/61OlWK4WQbL._AC_SY879_.jpg',
  description: 'Iphones not so newest innovation, Best Take, and 7 years of security updates.',
  specifications: {
    display: '6.7" LTPO OLED',
    processor: 'A14 chip',
    storage: '128GB',
    camera: '50MP Main + 48MP Ultra Wide + 48MP Telephoto',
    battery: '5050mAh'
  },
  rating: 4.5,
  reviewCount: 1367,
  stockLevel: 14,
  brand: 'Google',
  featured: false
}
];

export function getNextId() {
return nextId++;
}