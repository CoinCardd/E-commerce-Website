// MongoDB setup script for computer-shop database

// Connect to database (run this with: node setup-database.js)
const { MongoClient } = require('mongodb');
const bcrypt = require('bcrypt');

const url = 'mongodb://localhost:27017';
const dbName = 'computer-shop';

async function setupDatabase() {
  const client = new MongoClient(url);
  
  try {
    await client.connect();
    console.log('Connected to MongoDB server');
    
    const db = client.db(dbName);
    
    // Create collections
    await db.createCollection('users');
    await db.createCollection('products');
    await db.createCollection('categories');
    await db.createCollection('orders');
    await db.createCollection('carts');
    await db.createCollection('reviews');
    
    console.log('Collections created successfully');
    
    // Create indexes
    await db.collection('users').createIndex({ email: 1 }, { unique: true });
    await db.collection('products').createIndex({ name: 1 });
    await db.collection('categories').createIndex({ name: 1 }, { unique: true });
    
    console.log('Indexes created successfully');
    
    // Sample admin user
    const adminPassword = await bcrypt.hash('admin123', 10);
    await db.collection('users').insertOne({
      fullName: "Admin User",
      email: "admin@computershop.com",
      password: adminPassword,
      isAdmin: true,
      isActive: true,
      typeLogin: "local",
      phone: "0123456789",
      createdAt: new Date(),
      updatedAt: new Date()
    });
    
    // Sample categories
    const categories = [
      {
        name: "iPhone",
        description: "Apple iPhone products",
        image: "iphone-category.jpg",
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "MacBook",
        description: "Apple MacBook products",
        image: "macbook-category.jpg",
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "iPad",
        description: "Apple iPad products",
        image: "ipad-category.jpg",
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Apple Watch",
        description: "Apple Watch products",
        image: "watch-category.jpg",
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    
    await db.collection('categories').insertMany(categories);
    
    // Sample products
    const categoryIds = {};
    const categoriesFromDb = await db.collection('categories').find().toArray();
    categoriesFromDb.forEach(cat => {
      categoryIds[cat.name] = cat._id;
    });
    
    // Updated product schema to match the application's fields
    const products = [
      {
        name: "iPhone 15 Pro Max",
        price: 1199.99,
        priceDiscount: 1099.99,
        description: "The latest iPhone with advanced features",
        images: ["iphone15-1.jpg", "iphone15-2.jpg"],
        category: categoryIds["iPhone"],
        brand: "Apple",
        stock: 50,  // Changed from countInStock to match your schema
        cpu: "A17 Bionic",
        screen: "6.7-inch Super Retina XDR",
        gpu: "Apple GPU (5-core)",
        storage: "256GB",
        screenHz: "120Hz",
        ram: "8GB",
        battery: "4422 mAh",
        camera: "48MP main, 12MP ultra-wide, 12MP telephoto",
        weight: "221g",
        features: ["A17 Bionic chip", "Pro camera system", "Super Retina XDR display"],
        rating: 4.8,
        numReviews: 24,
        isFeatured: true,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "MacBook Pro 16",
        price: 2499.99,
        priceDiscount: 2299.99,
        description: "Powerful MacBook for professionals",
        images: ["macbook-pro-1.jpg", "macbook-pro-2.jpg"],
        category: categoryIds["MacBook"],
        brand: "Apple",
        stock: 30,  // Changed from countInStock to match your schema
        cpu: "M2 Pro",
        screen: "16-inch Liquid Retina XDR",
        gpu: "32-core Neural Engine",
        storage: "512GB SSD",
        screenHz: "120Hz",
        ram: "16GB",
        battery: "100Wh lithium-polymer",
        camera: "1080p FaceTime HD",
        weight: "2.1kg",
        features: ["M2 Pro chip", "16-inch Retina display", "Up to 20 hours battery life"],
        rating: 4.9,
        numReviews: 18,
        isFeatured: true,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    
    await db.collection('products').insertMany(products);
    
    console.log('Sample data inserted successfully');
    console.log('Database setup complete!');
    
  } catch (err) {
    console.error('Error setting up database:', err);
  } finally {
    await client.close();
  }
}

setupDatabase();