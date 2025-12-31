const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// 1. Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Database Connected"))
  .catch(err => console.error("❌ Connection Error:", err));

// 2. Data Models
const User = mongoose.model('User', new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['USER', 'ADMIN'], default: 'USER' }
}));

const Task = mongoose.model('Task', new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}));

// 3. Auth Middleware (Security)
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Access Denied. No token provided." });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) { res.status(400).json({ message: "Invalid Token" }); }
};

// 4. API Endpoints
// Auth: Register
app.post('/api/v1/auth/register', async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const user = await User.create({ ...req.body, password: hashedPassword });
    res.status(201).json({ message: "User registered successfully" });
  } catch (err) { res.status(400).json({ message: "User already exists or error occurred" }); }
});

// Auth: Login
app.post('/api/v1/auth/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (user && await bcrypt.compare(req.body.password, user.password)) {
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '2h' });
    res.json({ token, role: user.role, email: user.email });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
});

// CRUD: Tasks (Protected)
app.get('/api/v1/tasks', authenticate, async (req, res) => {
  // ADMIN can see all tasks, USER only their own
  const filter = req.user.role === 'ADMIN' ? {} : { userId: req.user.id };
  const tasks = await Task.find(filter);
  res.json(tasks);
});

app.post('/api/v1/tasks', authenticate, async (req, res) => {
  const task = await Task.create({ ...req.body, userId: req.user.id });
  res.status(201).json(task);
});

app.listen(5000, () => console.log('🚀 Server running on http://localhost:5000'));