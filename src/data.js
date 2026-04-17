const products = [
  {
    key: 1,
    brand: "Apple",
    image: "https://m.media-amazon.com/images/I/81CgtwSII3L._SL1500_.jpg",
    name: "iPhone 15 Pro",
    price: 134999,
    originalPrice: 149999,
    discount: "10% OFF",
    rating: 4.8,
    isBestSeller: true
  },
  {
    key: 2,
    brand: "Samsung",
    image: "https://m.media-amazon.com/images/I/71qX+g4g5FL._SL1500_.jpg",
    name: "Samsung Galaxy S24",
    price: 89999,
    originalPrice: 99999,
    discount: "10% OFF",
    rating: 4.7,
    isBestSeller: true
  },
  {
    key: 3,
    brand: "Apple",
    image: "https://m.media-amazon.com/images/I/71TPda7cwUL._SL1500_.jpg",
    name: "MacBook Air M3",
    price: 114999,
    originalPrice: 124999,
    discount: "8% OFF",
    rating: 4.9,
    isBestSeller: true
  },
  {
    key: 4,
    brand: "Dell",
    image: "https://m.media-amazon.com/images/I/61RvCwjI7dL._SL1080_.jpg",
    name: "Dell XPS 13",
    price: 99999,
    originalPrice: 109999,
    discount: "9% OFF",
    rating: 4.6,
    isBestSeller: false
  },
  {
    key: 5,
    brand: "HP",
    image: "https://m.media-amazon.com/images/I/71f5Eu5lJSL._SL1500_.jpg",
    name: "HP Pavilion Laptop",
    price: 65999,
    originalPrice: 74999,
    discount: "12% OFF",
    rating: 4.4,
    isBestSeller: false
  },
  {
    key: 6,
    brand: "Lenovo",
    image: "https://m.media-amazon.com/images/I/71IG9hT6Y1L._SL1500_.jpg",
    name: "Lenovo Legion Gaming Laptop",
    price: 119999,
    originalPrice: 139999,
    discount: "14% OFF",
    rating: 4.7,
    isBestSeller: true
  },
  {
    key: 7,
    brand: "Intel",
    image: "https://m.media-amazon.com/images/I/61xq3PZ9F-L._SL1500_.jpg",
    name: "Intel i9 Processor",
    price: 45999,
    originalPrice: 49999,
    discount: "8% OFF",
    rating: 4.8,
    isBestSeller: true
  },
  {
    key: 8,
    brand: "AMD",
    image: "https://m.media-amazon.com/images/I/61vGQNUEsGL._SL1500_.jpg",
    name: "AMD Ryzen 9 CPU",
    price: 42999,
    originalPrice: 47999,
    discount: "10% OFF",
    rating: 4.9,
    isBestSeller: true
  },
  {
    key: 9,
    brand: "NVIDIA",
    image: "https://m.media-amazon.com/images/I/71l5Z7k7LxL._SL1500_.jpg",
    name: "NVIDIA RTX 4070 GPU",
    price: 74999,
    originalPrice: 82999,
    discount: "9% OFF",
    rating: 4.8,
    isBestSeller: true
  },
  {
    key: 10,
    brand: "Apple",
    image: "https://m.media-amazon.com/images/I/81gC7frRJyL._SL1500_.jpg",
    name: "Apple iPad Pro",
    price: 89999,
    originalPrice: 99999,
    discount: "10% OFF",
    rating: 4.7,
    isBestSeller: true
  },
  {
    key: 11,
    brand: "Samsung",
    image: "https://m.media-amazon.com/images/I/71S8U9VzLTL._SL1500_.jpg",
    name: "Samsung Galaxy Tab S9",
    price: 69999,
    originalPrice: 79999,
    discount: "12% OFF",
    rating: 4.6,
    isBestSeller: false
  },
  {
    key: 12,
    brand: "Sony",
    image: "https://m.media-amazon.com/images/I/61bK6PMOC3L._SL1500_.jpg",
    name: "Sony WH-1000XM5 Headphones",
    price: 29999,
    originalPrice: 34999,
    discount: "14% OFF",
    rating: 4.9,
    isBestSeller: true
  },
  {
    key: 13,
    brand: "Apple",
    image: "https://m.media-amazon.com/images/I/61SUj2aKoEL._SL1500_.jpg",
    name: "Apple AirPods Pro",
    price: 24999,
    originalPrice: 26999,
    discount: "7% OFF",
    rating: 4.8,
    isBestSeller: true
  },
  {
    key: 14,
    brand: "Logitech",
    image: "https://m.media-amazon.com/images/I/61mpMH5TzkL._SL1500_.jpg",
    name: "Logitech Gaming Mouse",
    price: 4999,
    originalPrice: 5999,
    discount: "16% OFF",
    rating: 4.5,
    isBestSeller: false
  },
  {
    key: 15,
    brand: "Redragon",
    image: "https://m.media-amazon.com/images/I/71kr3WAj1FL._SL1500_.jpg",
    name: "Mechanical Keyboard RGB",
    price: 6999,
    originalPrice: 8999,
    discount: "22% OFF",
    rating: 4.6,
    isBestSeller: true
  },
  {
    key: 16,
    brand: "LG",
    image: "https://m.media-amazon.com/images/I/81QpkIctqPL._SL1500_.jpg",
    name: "LG UltraWide Monitor",
    price: 29999,
    originalPrice: 34999,
    discount: "14% OFF",
    rating: 4.7,
    isBestSeller: false
  },
  {
    key: 17,
    brand: "Samsung",
    image: "https://m.media-amazon.com/images/I/81Zt42ioCgL._SL1500_.jpg",
    name: "Samsung 4K Monitor",
    price: 27999,
    originalPrice: 31999,
    discount: "13% OFF",
    rating: 4.6,
    isBestSeller: false
  },
  {
    key: 18,
    brand: "SanDisk",
    image: "https://m.media-amazon.com/images/I/61lM4u8fE0L._SL1500_.jpg",
    name: "External SSD 1TB",
    price: 8999,
    originalPrice: 10999,
    discount: "18% OFF",
    rating: 4.7,
    isBestSeller: true
  },
  {
    key: 19,
    brand: "TP-Link",
    image: "https://m.media-amazon.com/images/I/61F1hWZlCkL._SL1500_.jpg",
    name: "WiFi 6 Router",
    price: 5999,
    originalPrice: 7999,
    discount: "25% OFF",
    rating: 4.5,
    isBestSeller: false
  },
  {
    key: 20,
    brand: "Apple",
    image: "https://m.media-amazon.com/images/I/71Swqqe7XAL._SL1500_.jpg",
    name: "Smart Watch Series 9",
    price: 39999,
    originalPrice: 44999,
    discount: "11% OFF",
    rating: 4.8,
    isBestSeller: true
  }
];

export default products;