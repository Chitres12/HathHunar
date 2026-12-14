const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const crypto = require('crypto');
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
const MONGODB_URI = process.env.MONGODB_URI;

let isConnected = false;

const connectDB = async () => {
  if (isConnected && mongoose.connection.readyState === 1) {
    return;
  }
  if (!MONGODB_URI) {
    console.error('MongoDB Atlas Connection Error: MONGODB_URI environment variable is not set.');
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

// Define User Schema & Model
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, required: true, trim: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.models.User || mongoose.model('User', userSchema);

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
  likedBy: [{ type: String }], // Array of user emails who liked this post
  comments: [commentSchema],
  createdAt: { type: Date, default: Date.now, expires: 259200 } // Auto-deletes from MongoDB Atlas after 3 days (259200 seconds)
});

const Post = mongoose.models.Post || mongoose.model('Post', postSchema);

// --- ADMIN AUTH HELPERS (Credentials stored in .env / Vercel Env Vars only) ---
const getAdminSigningKey = () => process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || '';

const createAdminToken = (username) => {
  const key = getAdminSigningKey();
  if (!key) return '';
  const payload = Buffer.from(JSON.stringify({ u: username, exp: Date.now() + 12 * 60 * 60 * 1000 })).toString('base64url');
  const sig = crypto.createHmac('sha256', key).update(payload).digest('base64url');
  return `${payload}.${sig}`;
};

const verifyAdminToken = (token) => {
  try {
    const key = getAdminSigningKey();
    if (!key || !token || typeof token !== 'string' || !token.includes('.')) return false;
    const [payload, sig] = token.split('.');
    const expectedSig = crypto.createHmac('sha256', key).update(payload).digest('base64url');
    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return false;
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return Boolean(data && data.u === process.env.ADMIN_USERNAME && data.exp > Date.now());
  } catch (e) {
    return false;
  }
};

// --- AUTH API ROUTES ---

// 1. POST /api/auth/signup - User Registration
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({ success: false, error: 'Name, email, mobile number, and password are required.' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const normalizedPhone = phone.trim();

    if (
      process.env.ADMIN_USERNAME &&
      (name.trim() === process.env.ADMIN_USERNAME || normalizedEmail === process.env.ADMIN_USERNAME.toLowerCase())
    ) {
      return res.status(400).json({ success: false, error: 'This username or email is reserved.' });
    }

    const existingUser = await User.findOne({
      $or: [{ email: normalizedEmail }, { phone: normalizedPhone }]
    });

    if (existingUser) {
      return res.status(400).json({ success: false, error: 'An account with this email or mobile number already exists.' });
    }

    const newUser = new User({
      name: name.trim(),
      email: normalizedEmail,
      phone: normalizedPhone,
      password // Simple string storage for agency platform user credentials
    });

    const savedUser = await newUser.save();

    res.status(201).json({
      success: true,
      user: { id: savedUser._id, name: savedUser.name, email: savedUser.email, phone: savedUser.phone }
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ success: false, error: 'Failed to create account.' });
  }
});

// 2. POST /api/auth/login - User & Secret Admin Authentication
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, phone, password } = req.body;
    const rawIdentifier = (email || phone || '').trim();
    const identifier = rawIdentifier.toLowerCase();

    if (!identifier || !password) {
      return res.status(400).json({ success: false, error: 'Email/Mobile number and password are required.' });
    }

    // Check secret Admin credentials from environment variables
    const adminUser = process.env.ADMIN_USERNAME;
    const adminPass = process.env.ADMIN_PASSWORD;
    if (adminUser && adminPass && rawIdentifier === adminUser && password === adminPass) {
      const adminToken = createAdminToken(adminUser);
      return res.json({
        success: true,
        isAdmin: true,
        adminToken,
        user: { id: 'admin', name: 'Admin', email: 'admin@hathhunar.local', role: 'admin' }
      });
    }

    const user = await User.findOne({
      $or: [{ email: identifier }, { phone: identifier }]
    });

    if (!user || user.password !== password) {
      return res.status(401).json({ success: false, error: 'Invalid credentials. Please check your email/mobile and password.' });
    }

    res.json({
      success: true,
      user: { id: user._id, name: user.name, email: user.email, phone: user.phone }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, error: 'Authentication failed.' });
  }
});

// 2b. POST /api/auth/verify-admin - Verify Admin Session Token
app.post('/api/auth/verify-admin', (req, res) => {
  const token = (req.body && req.body.token) || '';
  if (verifyAdminToken(token)) {
    return res.json({ success: true, isAdmin: true });
  }
  return res.status(401).json({ success: false, isAdmin: false });
});

// --- POST API ROUTES ---

// 3. GET /api/posts - Fetch all active feed posts created within the last 3 days, ordered by Likes count
app.get('/api/posts', async (req, res) => {
  try {
    const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);
    // Purge any post older than 3 days
    await Post.deleteMany({ createdAt: { $lt: threeDaysAgo } });

    // Order posts primarily by likes descending (most liked first), then by newest
    const posts = await Post.find({ createdAt: { $gte: threeDaysAgo } })
      .sort({ likes: -1, createdAt: -1 })
      .exec();

    res.json({ success: true, count: posts.length, data: posts });
  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch posts from MongoDB Atlas' });
  }
});

// 4. POST /api/posts - Upload new post to MongoDB Atlas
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
      likedBy: [],
      comments: []
    });

    const savedPost = await newPost.save();
    res.status(201).json({ success: true, message: 'Post published to MongoDB Atlas feed!', data: savedPost });
  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).json({ success: false, error: 'Failed to publish post to MongoDB Atlas' });
  }
});

// 5. POST /api/posts/:id/like - Single-Like Toggle per User (Like / Dislike)
app.post('/api/posts/:id/like', async (req, res) => {
  try {
    const { id } = req.params;
    const { userEmail } = req.body;

    if (!userEmail) {
      return res.status(401).json({ success: false, error: 'Please log in to like posts.' });
    }

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ success: false, error: 'Post not found.' });
    }

    if (!post.likedBy) post.likedBy = [];

    const normalizedEmail = userEmail.toLowerCase().trim();
    const hasLiked = post.likedBy.includes(normalizedEmail);

    if (hasLiked) {
      // User already liked this post -> Unlike (Dislike)
      post.likedBy = post.likedBy.filter(email => email !== normalizedEmail);
      post.likes = Math.max(0, post.likes - 1);
    } else {
      // User has not liked this post -> Add Like
      post.likedBy.push(normalizedEmail);
      post.likes += 1;
    }

    await post.save();

    res.json({
      success: true,
      likes: post.likes,
      liked: !hasLiked,
      data: post
    });
  } catch (error) {
    console.error('Error updating likes:', error);
    res.status(500).json({ success: false, error: 'Failed to update like' });
  }
});

// 6. POST /api/posts/:id/comment - Add comment to post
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
      author: author && author.trim() ? author.trim() : 'HathHunar Member',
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

// 7. DELETE /api/posts/:id - Optional endpoint to remove a post
app.delete('/api/posts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Post.findByIdAndDelete(id);
    res.json({ success: true, message: 'Post deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to delete post' });
  }
});

// --- BUSINESS DIRECTORY SCHEMA & API ROUTES (MongoDB Atlas) ---
const businessSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  owner: { type: String, required: true, trim: true },
  type: { type: String, required: true, trim: true },
  subType: { type: String, default: '', trim: true },
  subTypes: [{ type: String, trim: true }],
  email: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  address: { type: String, required: true, trim: true },
  image: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

const Business = mongoose.models.Business || mongoose.model('Business', businessSchema);

const requireAdmin = (req, res, next) => {
  const token = req.headers['x-admin-token'] || (req.body && req.body.adminToken) || '';
  if (!verifyAdminToken(token)) {
    return res.status(401).json({ success: false, error: 'Admin authorization required.' });
  }
  next();
};

// GET /api/businesses - Public list of all registered businesses
app.get('/api/businesses', async (req, res) => {
  try {
    const businesses = await Business.find({}).sort({ createdAt: -1 }).exec();
    res.json({ success: true, count: businesses.length, data: businesses });
  } catch (error) {
    console.error('Error fetching businesses:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch businesses.' });
  }
});

// POST /api/businesses - Admin-only create business
app.post('/api/businesses', requireAdmin, async (req, res) => {
  try {
    const { name, owner, type, subType, subTypes, email, phone, address, image } = req.body;
    if (!name || !owner || !type || !email || !phone || !address) {
      return res.status(400).json({ success: false, error: 'All required business fields must be provided.' });
    }
    const cleanSubTypes = Array.isArray(subTypes) ? subTypes.map(s => String(s).trim()).filter(Boolean) : [];
    const newBiz = new Business({
      name: name.trim(),
      owner: owner.trim(),
      type: type.trim(),
      subType: (subType || cleanSubTypes.join(', ')).trim(),
      subTypes: cleanSubTypes,
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      image: image || ''
    });
    const saved = await newBiz.save();
    res.status(201).json({ success: true, data: saved });
  } catch (error) {
    console.error('Error creating business:', error);
    res.status(500).json({ success: false, error: 'Failed to register business.' });
  }
});

// PUT /api/businesses/:id - Admin-only update business
app.put('/api/businesses/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, owner, type, subType, subTypes, email, phone, address, image } = req.body;
    if (!name || !owner || !type || !email || !phone || !address) {
      return res.status(400).json({ success: false, error: 'All required business fields must be provided.' });
    }
    const cleanSubTypes = Array.isArray(subTypes) ? subTypes.map(s => String(s).trim()).filter(Boolean) : [];
    const updated = await Business.findByIdAndUpdate(
      id,
      {
        name: name.trim(),
        owner: owner.trim(),
        type: type.trim(),
        subType: (subType || cleanSubTypes.join(', ')).trim(),
        subTypes: cleanSubTypes,
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim(),
        image: image || ''
      },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Business not found.' });
    }
    res.json({ success: true, data: updated });
  } catch (error) {
    console.error('Error updating business:', error);
    res.status(500).json({ success: false, error: 'Failed to update business.' });
  }
});

// DELETE /api/businesses/:id - Admin-only delete business
app.delete('/api/businesses/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await Business.findByIdAndDelete(id);
    res.json({ success: true, message: 'Business deleted successfully.' });
  } catch (error) {
    console.error('Error deleting business:', error);
    res.status(500).json({ success: false, error: 'Failed to delete business.' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date(), dbConnected: isConnected });
});

module.exports = app;
