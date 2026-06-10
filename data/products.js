const products = [
  // Men's Clothing
  { id: 1, name: "Classic White Tee", category: "men", subcategory: "clothing", price: 1299, originalPrice: 1800, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80", rating: 4.5, reviews: 128, badge: "Bestseller", tags: ["casual", "basic", "summer", "tshirt", "men"] },
  { id: 2, name: "Slim Fit Chinos", category: "men", subcategory: "clothing", price: 3499, originalPrice: 4500, image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&q=80", rating: 4.3, reviews: 89, badge: "Sale", tags: ["formal", "pants", "office", "men"] },
  { id: 3, name: "Denim Jacket", category: "men", subcategory: "clothing", price: 5999, originalPrice: 7000, image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&q=80", rating: 4.7, reviews: 214, badge: "Top Rated", tags: ["jacket", "denim", "casual", "men", "winter"] },
  { id: 4, name: "Formal Oxford Shirt", category: "men", subcategory: "clothing", price: 2799, originalPrice: 3200, image: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=400&q=80", rating: 4.4, reviews: 67, badge: null, tags: ["formal", "shirt", "office", "men"] },

  // Women's Clothing
  { id: 5, name: "Floral Wrap Dress", category: "women", subcategory: "clothing", price: 3999, originalPrice: 5000, image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&q=80", rating: 4.8, reviews: 302, badge: "New", tags: ["dress", "floral", "summer", "women", "casual"] },
  { id: 6, name: "High Waist Jeans", category: "women", subcategory: "clothing", price: 4299, originalPrice: 5500, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&q=80", rating: 4.6, reviews: 178, badge: "Bestseller", tags: ["jeans", "denim", "casual", "women"] },
  { id: 7, name: "Embroidered Kurta", category: "women", subcategory: "clothing", price: 2499, originalPrice: 3000, image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&q=80", rating: 4.9, reviews: 445, badge: "Top Rated", tags: ["kurta", "ethnic", "traditional", "women", "pakistan"] },
  { id: 8, name: "Blazer Set", category: "women", subcategory: "clothing", price: 6499, originalPrice: 8000, image: "https://images.unsplash.com/photo-1594938298603-c8148c4b4d48?w=400&q=80", rating: 4.5, reviews: 93, badge: "Sale", tags: ["blazer", "formal", "office", "women"] },

  // Shoes
  { id: 9, name: "White Sneakers", category: "shoes", subcategory: "casual", price: 4999, originalPrice: 6500, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", rating: 4.7, reviews: 521, badge: "Bestseller", tags: ["sneakers", "shoes", "casual", "white", "unisex"] },
  { id: 10, name: "Leather Oxford", category: "shoes", subcategory: "formal", price: 7999, originalPrice: 10000, image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=400&q=80", rating: 4.6, reviews: 156, badge: null, tags: ["shoes", "formal", "leather", "oxford", "men"] },
  { id: 11, name: "Block Heel Sandals", category: "shoes", subcategory: "women", price: 3299, originalPrice: 4000, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=80", rating: 4.4, reviews: 88, badge: "New", tags: ["sandals", "heels", "women", "summer"] },
  { id: 12, name: "Running Shoes", category: "shoes", subcategory: "sports", price: 8499, originalPrice: 11000, image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&q=80", rating: 4.8, reviews: 374, badge: "Top Rated", tags: ["shoes", "running", "sports", "gym", "unisex"] },

  // Accessories
  { id: 13, name: "Leather Wallet", category: "accessories", subcategory: "bags", price: 1999, originalPrice: 2500, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80", rating: 4.5, reviews: 203, badge: null, tags: ["wallet", "leather", "accessories", "men"] },
  { id: 14, name: "Tote Bag", category: "accessories", subcategory: "bags", price: 2799, originalPrice: 3500, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80", rating: 4.6, reviews: 167, badge: "Bestseller", tags: ["bag", "tote", "women", "accessories"] },
  { id: 15, name: "Aviator Sunglasses", category: "accessories", subcategory: "eyewear", price: 2299, originalPrice: 3000, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80", rating: 4.4, reviews: 112, badge: "Sale", tags: ["sunglasses", "accessories", "summer", "unisex"] },
  { id: 16, name: "Minimalist Watch", category: "accessories", subcategory: "watches", price: 12999, originalPrice: 16000, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80", rating: 4.9, reviews: 289, badge: "Premium", tags: ["watch", "accessories", "luxury", "unisex", "gift"] },
];

module.exports = products;
