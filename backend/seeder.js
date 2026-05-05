const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");
const User = require("./models/User");

dotenv.config();

const products = [
  {
    name: "Monstera Deliciosa",
    price: 799,
    category: "plants",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500",
    description:
      "The iconic Swiss Cheese Plant with stunning split leaves. Perfect for bright indoor spaces. Air-purifying and low maintenance.",
    stock: 25,
    rating: 4.8,
    numReviews: 124,
    featured: true,
    bestSeller: true,
    newArrival: false,
  },
  {
    name: "Fiddle Leaf Fig",
    price: 1299,
    category: "plants",
    image: "https://images.unsplash.com/photo-1598880940080-ff9a29891b85?w=500",
    description:
      "A stunning statement plant with large, glossy leaves. Perfect for living rooms and office spaces. Grows tall and majestic.",
    stock: 12,
    rating: 4.6,
    numReviews: 89,
    featured: true,
    bestSeller: false,
    newArrival: true,
  },
  {
    name: "Snake Plant",
    price: 499,
    category: "plants",
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e4de0?w=500",
    description:
      "Nearly indestructible and perfect for beginners. Purifies air and thrives in low-light conditions. Modern architectural look.",
    stock: 50,
    rating: 4.9,
    numReviews: 231,
    featured: false,
    bestSeller: true,
    newArrival: false,
  },
  {
    name: "Peace Lily",
    price: 599,
    category: "plants",
    image: "https://images.unsplash.com/photo-1616690248070-8ac05f6e37f4?w=500",
    description:
      "Elegant white blooms and lush green foliage. One of the best air-purifying plants. Thrives in low to medium light.",
    stock: 30,
    rating: 4.7,
    numReviews: 156,
    featured: true,
    bestSeller: false,
    newArrival: false,
  },
  {
    name: "Pothos Golden",
    price: 299,
    category: "plants",
    image: "https://images.unsplash.com/photo-1600411833196-7c1f6b1a8b90?w=500",
    description:
      "The classic trailing vine with heart-shaped golden-green leaves. Extremely easy to care for and propagate. Great for shelves.",
    stock: 60,
    rating: 4.8,
    numReviews: 198,
    featured: false,
    bestSeller: true,
    newArrival: false,
  },
  {
    name: "ZZ Plant",
    price: 699,
    category: "plants",
    image: "https://images.unsplash.com/photo-1602491453631-e2a5ad90a131?w=500",
    description:
      "Striking glossy dark green leaves on arching stems. Drought tolerant and perfect for forgetful plant parents. Very low maintenance.",
    stock: 20,
    rating: 4.7,
    numReviews: 92,
    featured: false,
    bestSeller: false,
    newArrival: true,
  },
  {
    name: "Ceramic White Pot - Large",
    price: 899,
    category: "pots",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
    description:
      "Premium matte white ceramic pot with drainage hole. Minimalist design complements any interior style. Diameter: 25cm.",
    stock: 35,
    rating: 4.6,
    numReviews: 67,
    featured: true,
    bestSeller: false,
    newArrival: false,
  },
  {
    name: "Terracotta Pot Set",
    price: 649,
    category: "pots",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500",
    description:
      "Set of 3 classic terracotta pots in different sizes. Natural clay promotes healthy root growth. Perfect for succulents and herbs.",
    stock: 45,
    rating: 4.8,
    numReviews: 113,
    featured: false,
    bestSeller: true,
    newArrival: false,
  },
  {
    name: "Hanging Macramé Planter",
    price: 549,
    category: "pots",
    image: "https://images.unsplash.com/photo-1545241047-6083a3684587?w=500",
    description:
      "Handcrafted boho macramé plant hanger. Fits pots up to 15cm. Adds a natural, textural element to any space.",
    stock: 28,
    rating: 4.5,
    numReviews: 78,
    featured: true,
    bestSeller: false,
    newArrival: true,
  },
  {
    name: "Self-Watering Pot",
    price: 1099,
    category: "pots",
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=500",
    description:
      "Smart self-watering pot with water reservoir. Water level indicator keeps your plants perfectly hydrated. Modern sleek design.",
    stock: 18,
    rating: 4.9,
    numReviews: 44,
    featured: false,
    bestSeller: false,
    newArrival: true,
  },
  {
    name: "Plant Care Kit",
    price: 799,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500",
    description:
      "Complete care kit with pruning shears, soil scoop, mister bottle, and plant markers. Everything a plant parent needs.",
    stock: 40,
    rating: 4.7,
    numReviews: 88,
    featured: true,
    bestSeller: true,
    newArrival: false,
  },
  {
    name: "Premium Potting Mix",
    price: 349,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=500",
    description:
      "Professional-grade potting mix with perlite, coco coir, and slow-release fertilizer. Perfect for indoor plants. 5kg bag.",
    stock: 55,
    rating: 4.8,
    numReviews: 145,
    featured: false,
    bestSeller: true,
    newArrival: false,
  },
  {
    name: "Plant Mister Bottle",
    price: 249,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1581578017426-c07e30d26b73?w=500",
    description:
      "Beautiful glass misting bottle with brass spray nozzle. Creates fine mist for tropical plants that love humidity. 500ml.",
    stock: 70,
    rating: 4.6,
    numReviews: 62,
    featured: false,
    bestSeller: false,
    newArrival: true,
  },
  {
    name: "Bamboo Plant Stakes Set",
    price: 199,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=500",
    description:
      "Set of 20 natural bamboo plant support stakes. Eco-friendly and strong. Available in 30cm and 60cm lengths.",
    stock: 80,
    rating: 4.5,
    numReviews: 38,
    featured: false,
    bestSeller: false,
    newArrival: false,
  },
  {
    name: "Liquid Plant Fertilizer",
    price: 399,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1416664806563-bb6a5ab57ba4?w=500",
    description:
      "Balanced NPK liquid fertilizer for indoor plants. Promotes lush growth and vibrant foliage. 500ml concentrate makes 50L.",
    stock: 48,
    rating: 4.7,
    numReviews: 97,
    featured: true,
    bestSeller: false,
    newArrival: false,
  },
  {
    name: "Bird of Paradise",
    price: 2499,
    category: "plants",
    image: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=500",
    description:
      "The ultimate statement plant with huge tropical leaves. Creates a dramatic, resort-like atmosphere indoors. Slow growing but stunning.",
    stock: 8,
    rating: 4.9,
    numReviews: 56,
    featured: true,
    bestSeller: false,
    newArrival: true,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected for seeding...");

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log("🗑️  Cleared existing data");

    // Seed products
    await Product.insertMany(products);
    console.log(`🌿 Seeded ${products.length} products`);

    // Create admin user
    await User.create({
      name: "Admin",
      email: "admin@florafusion.com",
      password: "admin123",
      role: "admin",
    });
    console.log("👤 Admin user created: admin@florafusion.com / admin123");

    // Create test user
    await User.create({
      name: "Test User",
      email: "user@florafusion.com",
      password: "user123",
      role: "user",
    });
    console.log("👤 Test user created: user@florafusion.com / user123");

    console.log("\n✅ Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding error:", error);
    process.exit(1);
  }
};

seedDB();
