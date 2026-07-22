const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '15mb' })); // Support Base64 images up to 15MB
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

// Favicon 204 handler
app.get('/favicon.ico', (req, res) => res.status(204).end());

// Serve static files from parent root directory
app.use(express.static(path.join(__dirname, '..')));

// MongoDB Atlas Connection Setup with Serverless Connection Caching
const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://hathhunarads_db_user:4d1zCIrTHmUbi2l5@cluster0.ba7clhy.mongodb.net/hathhunar?retryWrites=true&w=majority&appName=Cluster0";

let isConnected = false;

const connectDB = async () => {
  if (isConnected && mongoose.connection.readyState === 1) {
    return;
  }
  try {
    const db = await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000
    });
    isConnected = db.connections[0].readyState === 1;
    console.log('MongoDB Atlas Connected Successfully');
  } catch (err) {
    console.error('MongoDB Atlas Connection Error:', err.message);
  }
};

// Ensure Database is Connected for API Endpoints Only
app.use('/api', async (req, res, next) => {
  await connectDB();
  next();
});

// Define Post Schema & Model
const commentSchema = new mongoose.Schema({
  author: { type: String, default: 'Community Member' },
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const postSchema = new mongoose.Schema({
  company: { type: String, required: true, trim: true },
  caption: { type: String, default: '', trim: true },
  imageUrl: { type: String, required: true },
  likes: { type: Number, default: 0 },
  comments: [commentSchema],
  createdAt: { type: Date, default: Date.now, expires: 259200 } // Auto-deletes from MongoDB Atlas after 3 days (259200 seconds)
});

const Post = mongoose.models.Post || mongoose.model('Post', postSchema);

// API Routes

// 1. GET /api/posts - Fetch all active feed posts created within the last 3 days
app.get('/api/posts', async (req, res) => {
  try {
    const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);
    // Purge any post older than 3 days
    await Post.deleteMany({ createdAt: { $lt: threeDaysAgo } });

    const posts = await Post.find({ createdAt: { $gte: threeDaysAgo } }).sort({ createdAt: -1 }).exec();
    res.json({ success: true, count: posts.length, data: posts });
  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch posts from MongoDB Atlas' });
  }
});

// 2. POST /api/posts - Upload new post to MongoDB Atlas
app.post('/api/posts', async (req, res) => {
  try {
    const { company, caption, imageUrl } = req.body;

    if (!company || !imageUrl) {
      return res.status(400).json({
        success: false,
        error: 'Company name and image file are required.'
      });
    }

    const newPost = new Post({
      company,
      caption: caption || '',
      imageUrl,
      likes: 0,
      comments: []
    });

    const savedPost = await newPost.save();
    res.status(201).json({ success: true, message: 'Post published to MongoDB Atlas feed!', data: savedPost });
  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).json({ success: false, error: 'Failed to publish post to MongoDB Atlas' });
  }
});

// 3. POST /api/posts/:id/like - Like or toggle like on post
app.post('/api/posts/:id/like', async (req, res) => {
  try {
    const { id } = req.params;
    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({ success: false, error: 'Post not found' });
    }

    post.likes += 1;
    await post.save();

    res.json({ success: true, likes: post.likes, data: post });
  } catch (error) {
    console.error('Error updating likes:', error);
    res.status(500).json({ success: false, error: 'Failed to update like' });
  }
});

// 4. POST /api/posts/:id/comment - Add comment to post
app.post('/api/posts/:id/comment', async (req, res) => {
  try {
    const { id } = req.params;
    const { author, text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ success: false, error: 'Comment text cannot be empty.' });
    }

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ success: false, error: 'Post not found' });
    }

    const newComment = {
      author: author && author.trim() ? author.trim() : 'HathHunar Visitor',
      text: text.trim(),
      createdAt: new Date()
    };

    post.comments.push(newComment);
    await post.save();

    res.json({ success: true, comments: post.comments, data: post });
  } catch (error) {
    console.error('Error adding comment:', error);
    res.status(500).json({ success: false, error: 'Failed to add comment' });
  }
});

// 5. DELETE /api/posts/:id - Optional endpoint to remove a post
app.delete('/api/posts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Post.findByIdAndDelete(id);
    res.json({ success: true, message: 'Post deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to delete post' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date(), dbConnected: isConnected });
});

module.exports = app;
