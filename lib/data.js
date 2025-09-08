// In-memory storage (replace with database in production)
// export const users = [];
export const products = [
  {
    id: '1',
    name: 'Laptop',
    price: 999,
    category: 'electronics',
    description: 'High-performance laptop',
    image: '/laptop.webp'
  },
  {
    id: '2',
    name: 'Mouse',
    price: 4,
    category: 'electronics',
    description: 'A beautiful style mouse',
    image: '/mouse.avif'
  },
  {
    id: '3',
    name: 'Keyboard',
    price: 9,
    category: 'electronics',
    description: 'Latest keyboard model',
    image: '/keyboard.webp'
  },
  {
    id: '4',
    name: 'Buds',
    price: 79,
    category: 'electronics',
    description: 'Comfortable running shoes',
    image: '/buds.webp'
  },
  {
    id: '5',
    name: 'IPhone',
    price:799,
    category: 'electronics',
    description: 'High-performance  beautiful IPhone',
    image: '/iphone.webp'
  },
  {
    id: '6',
    name: 'Samsung',
    price:789,
    category: 'electronics',
    description: 'High-performance Beautiful Samsung',
    image: '/samsung.webp'
  },
  {
    id: '7',
    name: 'Smartphone Vivo',
    price: 699,
    category: 'electronics',
    description: 'Latest smartphone model vivo',
    image: '/vivo.webp'
  },
  {
    id: '8',
    name: 'Google mini',
    price: 655,
    category: 'electronics',
    description: 'High-performance  beautiful Google',
    image: '/google.webp'
  },
  {
    id: '9',
    name: 'T-Shirt',
    price: 19,
    category: 'shirt',
    description: 'Comfortable cotton t-shirt',
    image: '/tisart1.jpeg'
  },
  {
    id: '10',
    name: 'T-Shirt',
    price: 29,
    category: 'shirt',
    description: 'Comfortable cotton t-shirt',
    image: '/tisart2.webp'
  },
  {
    id: '11',
    name: 'T-Shirt',
    price: 39,
    category: 'shirt',
    description: 'Comfortable cotton t-shirt',
    image: '/tisart3.jpeg'
  },
  {
    id: '12',
    name: 'Running Shoes',
    price: 51,
    category: 'shoes',
    description: 'Comfortable running shoes',
    image: '/shoes1.webp'
  },
  {
    id: '13',
    name: 'Running Shoes',
    price: 42,
    category: 'shoes',
    description: 'Comfortable running shoes',
    image: '/shoes2.webp'
  },
  {
    id: '14',
     name: 'Running Shoes',
    price:39,
    category: 'shoes',
    description: 'Comfortable running shoes',
    image: '/shoes3.webp'
  },
  {
    id: '15',
    name: 'Watch',
    price: 69,
    category: 'watch',
    description: 'Latest watch model',
    image: '/watch2.webp'
  },
  {
    id: '16',
    name: 'Watch',
    price: 87,
    category: 'watch',
    description: 'Latest watch model',
    image: '/watch3.webp'
  },
  {
    id: '17',
    name: 'Watch',
    price: 59,
    category: 'watch',
    description: 'Latest watch model',
    image: '/R.jpg'
  },
  {
    id: '18',
    name: 'T-Shirt',
    price: 29,
    category: 'shirt',
    description: 'Comfortable cotton t-shirt',
    image: '/tisart2.webp'
  },
  {
    id: '19',
    name: 'Smartphone',
    price: 699,
    category: 'electronics',
    description: 'Latest smartphone model',
    image: '/iphone.webp'
  },
  {
    id: '20',
    name: 'Running Shoes',
    price: 79,
    category: 'shoes',
    description: 'Comfortable running shoes',
    image: '/shoes1.webp'
  }
];
export const cartItems = [];

// Function to add new product
export function addProduct(product) {
  const newProduct = {
    id: Date.now().toString(),
    ...product,
    price: parseFloat(product.price)
  };
  products.push(newProduct);
  return newProduct;
}