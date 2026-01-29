# BiteLearn MVP - Adaptive Learning Platform

## 📚 Project Overview

**BiteLearn** is an adaptive learning platform for school students and independent learners. The MVP includes:
- 👨‍🎓 Student dashboard with searchable video lessons
- 👨‍🏫 Teacher dashboard for uploading lessons
- 🔐 Secure authentication with JWT & bcrypt
- 💾 SQLite database for persistent storage
- 🎨 Professional UI inspired by Skillshare
- 🌍 Multi-language ready (Uzbek & English)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (tested on v24.13.0)
- npm or yarn

### Installation

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### Running the Application

**Terminal 1 - Backend Server:**
```bash
npm start
```
Backend runs on `http://localhost:3000`

**Terminal 2 - Frontend Dev Server:**
```bash
cd frontend
npm run dev
```
Frontend runs on `http://localhost:3001`

### Environment Configuration

Create `.env` file in root directory:
```
PORT=3000
JWT_SECRET=your-super-secret-key-change-in-production
NODE_ENV=development
DB_PATH=./data/bitelearn.db
```

## 📂 Project Structure

```
bitelearn-mvp/
├── server/
│   └── index.js              # Express backend with SQLite & JWT
├── frontend/
│   ├── src/
│   │   ├── api.js            # Axios client for API calls
│   │   ├── App.jsx           # Main app component
│   │   ├── LoginForm.jsx     # Register/Login UI
│   │   ├── StudentDashboard.jsx    # Student view
│   │   ├── TeacherDashboard.jsx    # Teacher view
│   │   ├── RoleSelector.jsx  # Role selection
│   │   ├── PublicLanding.jsx # Public marketing page
│   │   ├── VideoPlayer.jsx   # Video player component
│   │   ├── icons.jsx         # SVG icon components
│   │   ├── App.css           # Modern responsive styles
│   │   └── main.jsx
│   ├── vite.config.js        # Vite dev server proxy
│   └── package.json
├── data/
│   └── bitelearn.db          # SQLite database (auto-created)
├── .env                      # Environment configuration
├── PRD.md & PRD_en.md        # Product requirements
└── README.md
```

## 🔐 Authentication & Security

### Password Security
- Passwords are hashed using **bcryptjs** (10 salt rounds)
- Plain text passwords are never stored
- Passwords are validated using bcrypt.compare()

### JWT Tokens
- Tokens issued on login/register with 30-day expiry
- Tokens are stored in browser localStorage
- Tokens sent as `Authorization: Bearer <token>` header
- Protected endpoints validate token and role

### Protected Endpoints
```javascript
GET  /videos           // Requires authentication
POST /videos           // Requires authentication + teacher role
POST /onboarding       // Requires authentication
POST /quiz/save        // Requires authentication
```

## 💾 Database Schema

### SQLite Tables

**users**
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  password TEXT NOT NULL (bcrypt hashed),
  role TEXT DEFAULT 'student',
  interests TEXT,
  level TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

**videos**
```sql
CREATE TABLE videos (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  instructor TEXT NOT NULL,
  category TEXT,
  duration INTEGER,
  level TEXT,
  description TEXT,
  students INTEGER DEFAULT 0,
  rating REAL DEFAULT 4.5,
  uploadedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  status TEXT DEFAULT 'active'
)
```

## 🎯 User Flows

### Student Flow
1. Click "Get Started" on public landing
2. Select "Student" role
3. Register with name, email, password
4. See Student Dashboard with video lessons
5. Search/Filter videos by title, instructor, category
6. Click video → See lesson details
7. Sign out

### Teacher Flow
1. Click "Get Started" on public landing
2. Select "Instructor" role
3. Register with name, email, password
4. See Teacher Dashboard
5. Click "Upload New Lesson"
6. Fill form and click "Publish Lesson"
7. See video in "Your Lessons" list

## 🔌 API Reference

### Authentication Endpoints

**Register**
```
POST /auth/register
Body: { name, email, password, role }
Response: { token, user: { email, name, role } }
```

**Login**
```
POST /auth/login
Body: { email, password }
Response: { token, user: { email, name, role } }
```

### Protected Endpoints

**List Videos**
```
GET /videos (requires auth)
Response: { videos: [...] }
```

**Upload Video (Teacher only)**
```
POST /videos (requires auth + teacher role)
Body: { title, category, duration, level, description }
Response: { video: {...} }
```

## 🧪 Testing

### Manual E2E Testing Steps
1. Start both servers (backend on 3000, frontend on 3001)
2. Open `http://localhost:3001` in browser
3. Click "Get Started"
4. Register as student
5. See 4 seed videos in dashboard
6. Search for videos
7. Click on a video
8. Sign out and login with same credentials

## 📦 Dependencies

### Backend
- express, body-parser, cors
- jsonwebtoken (JWT auth)
- bcryptjs (password hashing)
- sqlite3 (database)
- dotenv (environment variables)

### Frontend
- react, vite
- axios (HTTP client)

## 🚀 Production Checklist

- [ ] Change JWT_SECRET to strong random string
- [ ] Add JWT token refresh mechanism
- [ ] Implement rate limiting on auth endpoints
- [ ] Add input validation and sanitization
- [ ] Enable HTTPS
- [ ] Implement CSRF protection
- [ ] Add error logging and monitoring
- [ ] Implement video file storage (S3, etc.)
- [ ] Add adaptive bitrate streaming

## 📄 License

MIT License
