const mongoose = require('mongoose');
require('dotenv').config();

const Post = require('./models/Post');

const posts = [
  {
    title: "Getting Started with React",
    content: "React is a powerful JavaScript library for building user interfaces. In this post, we'll explore the basics of components, props, and state management.",
    author: "Sarah Johnson",
    category: "Technology"
  },
  {
    title: "10 Best Travel Destinations for 2025",
    content: "From the beaches of Bali to the mountains of Switzerland, discover the most exciting travel destinations for the upcoming year.",
    author: "Mike Chen",
    category: "Travel"
  },
  {
    title: "Healthy Breakfast Recipes",
    content: "Start your day right with these nutritious and delicious breakfast ideas. From smoothie bowls to overnight oats, we've got you covered!",
    author: "Emma Davis",
    category: "Food"
  },
  {
    title: "The Future of Artificial Intelligence",
    content: "AI is transforming every industry. Learn about the latest developments in machine learning, neural networks, and how AI will shape our future.",
    author: "David Kumar",
    category: "Technology"
  },
  {
    title: "Minimalist Living: A Beginner's Guide",
    content: "Discover the benefits of minimalist living and learn practical tips to declutter your life and focus on what truly matters.",
    author: "Lisa Anderson",
    category: "Lifestyle"
  },
  {
    title: "Exploring Japan: A Cultural Journey",
    content: "From ancient temples to modern cities, Japan offers a unique blend of tradition and innovation. Join us on this cultural adventure!",
    author: "Kenji Tanaka",
    category: "Travel"
  },
  {
    title: "Mastering Node.js and Express",
    content: "Build powerful backend applications with Node.js and Express. This comprehensive guide covers routing, middleware, and database integration.",
    author: "Alex Rodriguez",
    category: "Technology"
  },
  {
    title: "5-Minute Meditation for Busy People",
    content: "You don't need hours to meditate. Learn simple techniques to reduce stress and improve focus in just 5 minutes a day.",
    author: "Maya Patel",
    category: "Lifestyle"
  },
  {
    title: "Italian Pasta: Traditional Recipes",
    content: "Authentic Italian pasta recipes passed down through generations. Learn to make carbonara, amatriciana, and more from scratch!",
    author: "Giovanni Rossi",
    category: "Food"
  },
  {
    title: "Understanding MongoDB and NoSQL",
    content: "NoSQL databases like MongoDB are changing how we store data. Learn about document-based databases and when to use them.",
    author: "Rachel Kim",
    category: "Technology"
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    // Clear existing posts
    await Post.deleteMany({});
    console.log('Cleared existing posts');

    // Insert new posts
    await Post.insertMany(posts);
    console.log('10 blog posts created successfully!');

    process.exit();
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

seedDatabase();