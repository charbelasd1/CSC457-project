// Tech Gadgets Store - Enhanced product dataset
// Product shape with rich information:
// {
// id: number,
// name: string,
// price: number,
// inStock: boolean,
// category: string,
// tags: string[],
// createdAt: string (ISO date),
// image: string,
// description: string,
// specifications: object,
// rating: number,
// reviewCount: number,
// stockLevel: number,
// brand: string,
// featured: boolean
// }

let nextId = 11;

export const products = [
{ 
  id: 1, 
  name: 'iPhone 17 Pro Max', 
  price: 2199.99, 
  inStock: true, 
  category: 'Smartphones', 
  tags: ['flagship', 'iOS', 'premium'], 
  createdAt: new Date().toISOString(),
  image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400',
  description: 'The most advanced iPhone ever with titanium design, A17 Pro chip, and revolutionary camera system.',
  specifications: {
    display: '6.7" Super Retina XDR',
    processor: 'A17 Pro',
    storage: '256GB',
    camera: '48MP Main + 12MP Ultra Wide + 12MP Telephoto',
    battery: 'Up to 29 hours video playback'
  },
  rating: 4.8,
  reviewCount: 2847,
  stockLevel: 15,
  brand: 'Apple',
  featured: true
},
{ 
  id: 2, 
  name: 'MacBook Pro 14"', 
  price: 1999.99, 
  inStock: true, 
  category: 'Laptops', 
  tags: ['professional', 'M3', 'creative'], 
  createdAt: new Date().toISOString(),
  image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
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
  image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400',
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
  image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400',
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
  name: 'Dell XPS 13 Plus', 
  price: 1399.99, 
  inStock: true, 
  category: 'Laptops', 
  tags: ['ultrabook', 'windows', 'portable'], 
  createdAt: new Date().toISOString(),
  image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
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
  image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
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
  image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400',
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
  image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400',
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
  image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400',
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
  name: 'Google Pixel 8 Pro',
  price: 999.99,
  inStock: true,
  category: 'Smartphones',
  tags: ['android', 'AI', 'photography'],
  createdAt: new Date().toISOString(),
  image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
  description: 'AI-powered smartphone with Magic Eraser, Best Take, and 7 years of security updates.',
  specifications: {
    display: '6.7" LTPO OLED',
    processor: 'Google Tensor G3',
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