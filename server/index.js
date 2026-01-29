require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');
const multer = require('multer');

const app = express();
app.use(cors({
  origin: ['http://localhost:3001', 'http://localhost:3000'],
  credentials: true
}));
app.use(bodyParser.json());

// Environment variables
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_key_please_change';
const PORT = process.env.PORT || 3000;
const DB_PATH = process.env.DB_PATH || './data/bitelearn.db';
const UPLOAD_DIR = './data/uploads';

// Ensure data directory exists
const dataDir = path.dirname(DB_PATH);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Ensure uploads directory exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// Multer setup for video uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['video/mp4', 'video/mpeg', 'video/quicktime', 'video/webm', 'video/x-msvideo'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only video files are allowed (mp4, mpeg, mov, webm, avi)'));
    }
  },
  limits: {
    fileSize: 500 * 1024 * 1024 // 500MB max
  }
});

// SQLite database setup
const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) console.error('Database open error:', err);
  else console.log('Connected to SQLite database');
});

// Initialize database schema
db.serialize(() => {
  // Users table
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      password TEXT NOT NULL,
      role TEXT DEFAULT 'student',
      interests TEXT,
      level TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Videos table
  db.run(`
    CREATE TABLE IF NOT EXISTS videos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      instructor TEXT NOT NULL,
      category TEXT,
      duration INTEGER,
      level TEXT,
      description TEXT,
      thumbnail TEXT,
      url TEXT,
      students INTEGER DEFAULT 0,
      rating REAL DEFAULT 4.5,
      uploadedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      status TEXT DEFAULT 'active'
    )
  `);

  // Quiz progress table
  db.run(`
    CREATE TABLE IF NOT EXISTS quiz_progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      quizId TEXT NOT NULL,
      answers TEXT,
      position INTEGER,
      savedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (userId) REFERENCES users(id)
    )
  `);


  // Remove all demo videos on server start
  db.run("DELETE FROM videos", (err) => {
    if (err) console.error('Error deleting demo videos:', err);
  });
});

// Helper: run db query
function dbRun(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) reject(err);
      else resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

function dbGet(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

function dbAll(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

// Middleware: authenticate JWT
function authenticate(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'missing authorization' });
  const parts = auth.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ error: 'invalid authorization format' });
  const token = parts[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'invalid token' });
  }
}

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok', db: 'sqlite' }));

// Auth: register
app.post('/auth/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!email || !password || !name) return res.status(400).json({ error: 'name, email and password required' });

    // Check if user exists
    const existing = await dbGet('SELECT id FROM users WHERE email = ?', [email]);
    if (existing) return res.status(400).json({ error: 'user already exists' });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Insert user
    const result = await dbRun(
      'INSERT INTO users (email, name, password, role) VALUES (?, ?, ?, ?)',
      [email, name, hashedPassword, role || 'student']
    );

    const token = jwt.sign({ id: result.lastID, email, name, role: role || 'student' }, JWT_SECRET, { expiresIn: '30d' });
    res.json({ message: 'registered', token, user: { email, name, role: role || 'student' } });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'server error' });
  }
});

// Auth: login
app.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'email and password required' });

    const user = await dbGet('SELECT * FROM users WHERE email = ?', [email]);
    if (!user) return res.status(401).json({ error: 'invalid credentials' });

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) return res.status(401).json({ error: 'invalid credentials' });

    const token = jwt.sign({ id: user.id, email: user.email, name: user.name, role: user.role }, JWT_SECRET, { expiresIn: '30d' });
    res.json({ message: 'ok', token, user: { email: user.email, name: user.name, role: user.role } });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'server error' });
  }
});

// Onboarding: receive interests and level
app.post('/onboarding', async (req, res) => {
  try {
    const { userId, interests, level } = req.body;
    if (!userId) return res.status(400).json({ error: 'userId is required' });

    await dbRun(
      'UPDATE users SET interests = ?, level = ? WHERE id = ?',
      [JSON.stringify(interests), level, userId]
    );

    const questions = Array.from({ length: 10 }).map((_, i) => ({ id: i+1, text: `Diagnostic question ${i+1}` }));
    res.json({ message: 'onboarding saved', diagnostic: questions });
  } catch (err) {
    console.error('Onboarding error:', err);
    res.status(500).json({ error: 'server error' });
  }
});

// Diagnostic submission
app.post('/diagnostic', async (req, res) => {
  try {
    const { userId, answers } = req.body;
    if (!userId || !answers) return res.status(400).json({ error: 'userId and answers required' });
    const correct = answers.filter(a => a.correct).length;
    const score = Math.round((correct / answers.length) * 100);
    let recommended = 'beginner';
    if (score > 70) recommended = 'advanced';
    else if (score > 40) recommended = 'intermediate';
    res.json({ score, recommended });
  } catch (err) {
    console.error('Diagnostic error:', err);
    res.status(500).json({ error: 'server error' });
  }
});

// Generate study plan
app.post('/study-plan', async (req, res) => {
  try {
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ error: 'userId required' });
    const user = await dbGet('SELECT interests, level FROM users WHERE id = ?', [userId]);
    const interests = user && user.interests ? JSON.parse(user.interests) : ['General'];
    const level = (user && user.level) || 'beginner';
    const days = 7;
    const plan = [];
    for (let d = 0; d < days; d++) {
      const topic = interests[d % interests.length];
      plan.push({ day: d+1, topic: `${topic} - Lesson ${d+1}`, durationMinutes: 8 });
    }
    res.json({ plan });
  } catch (err) {
    console.error('Study plan error:', err);
    res.status(500).json({ error: 'server error' });
  }
});

// Save quiz progress
app.post('/quiz/save', async (req, res) => {
  try {
    const { userId, quizId, answers, position } = req.body;
    if (!userId || !quizId) return res.status(400).json({ error: 'userId and quizId required' });
    await dbRun(
      'INSERT INTO quiz_progress (userId, quizId, answers, position) VALUES (?, ?, ?, ?)',
      [userId, quizId, JSON.stringify(answers), position]
    );
    res.json({ message: 'quiz saved' });
  } catch (err) {
    console.error('Quiz save error:', err);
    res.status(500).json({ error: 'server error' });
  }
});

// Retrieve quiz progress
app.get('/quiz/:userId/:quizId', async (req, res) => {
  try {
    const data = await dbGet(
      'SELECT answers, position FROM quiz_progress WHERE userId = ? AND quizId = ? ORDER BY savedAt DESC LIMIT 1',
      [req.params.userId, req.params.quizId]
    );
    if (!data) return res.status(404).json({ error: 'not found' });
    res.json({ answers: JSON.parse(data.answers), position: data.position });
  } catch (err) {
    console.error('Quiz get error:', err);
    res.status(500).json({ error: 'server error' });
  }
});

// Smart reschedule
app.post('/smart-reschedule', (req, res) => {
  const { userId, daysMissed } = req.body;
  if (!userId) return res.status(400).json({ error: 'userId required' });
  // Simplified mock response
  const plan = Array.from({ length: daysMissed }).map((_, i) => ({
    day: i+1,
    topic: `Rescheduled Topic ${i+1}`,
    durationMinutes: 8
  }));
  res.json({ plan });
});

// Protected: list all videos
app.get('/videos', authenticate, async (req, res) => {
  try {
    const videos = await dbAll('SELECT * FROM videos ORDER BY uploadedAt DESC');
    res.json({ videos });
  } catch (err) {
    console.error('Get videos error:', err);
    res.status(500).json({ error: 'server error' });
  }
});

// Protected: teacher uploads new video metadata
// Multer for thumbnail
const uploadFields = upload.fields([
  { name: 'videoFile', maxCount: 1 },
  { name: 'thumbnail', maxCount: 1 }
]);

const randomThumbnails = [
  '/static/thumb1.jpg',
  '/static/thumb2.jpg',
  '/static/thumb3.jpg',
  '/static/thumb4.jpg',
  '/static/thumb5.jpg'
];

app.post('/videos', authenticate, uploadFields, async (req, res) => {
  try {
    const user = req.user;
    if (!user || user.role !== 'teacher') return res.status(403).json({ error: 'forbidden: only teachers can upload' });
    const { title, category, duration, level, description } = req.body;
    if (!title || !duration) return res.status(400).json({ error: 'title and duration required' });
    if (!req.files || !req.files['videoFile']) return res.status(400).json({ error: 'video file required' });

    const videoPath = `/uploads/${req.files['videoFile'][0].filename}`;
    const videoUrl = `http://localhost:3000${videoPath}`;

    let thumbnailUrl = '';
    if (req.files['thumbnail']) {
      const thumbPath = `/uploads/${req.files['thumbnail'][0].filename}`;
      thumbnailUrl = `http://localhost:3000${thumbPath}`;
    } else {
      // Use random placeholder
      const idx = Math.floor(Math.random() * randomThumbnails.length);
      thumbnailUrl = randomThumbnails[idx];
    }

    const result = await dbRun(
      `INSERT INTO videos (title, instructor, category, duration, level, description, url, thumbnail, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, user.name, category || 'General', parseInt(duration), level || 'beginner', description || '', videoUrl, thumbnailUrl, 'active']
    );

    const video = { 
      id: result.lastID, 
      title, 
      instructor: user.name, 
      category, 
      duration: parseInt(duration), 
      level, 
      description,
      url: videoUrl,
      thumbnail: thumbnailUrl,
      status: 'active',
      views: 0,
      uploadedAt: new Date().toISOString().split('T')[0]
    };
    res.json({ message: 'video uploaded successfully', video });
  } catch (err) {
    console.error('Upload video error:', err);
    res.status(500).json({ error: err.message || 'server error' });
  }
});

// Serve uploaded videos
app.use('/uploads', express.static(UPLOAD_DIR));
// Serve static thumbnails for random fallback
app.use('/static', express.static(path.join(__dirname, 'static')));

const server = app.listen(PORT, () => {
  console.log(`🚀 Server listening on port ${PORT}`);
  console.log(`📦 Database: ${DB_PATH}`);
  console.log(`🔐 Using bcrypt for password hashing and JWT for auth`);
});

process.on('SIGINT', () => {
  console.log('Shutting down...');
  server.close();
  db.close();
  process.exit(0);
});
