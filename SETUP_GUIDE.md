# TaskHub - Scalable Web App with Authentication & Dashboard

**A modern, full-stack task management application built with React, Express.js, MongoDB, and Tailwind CSS.**

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup Guide](#installation--setup-guide)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Usage Examples](#usage-examples)
- [Deployment Guide](#deployment-guide)
- [Scaling & Architecture](#scaling--architecture)
- [Troubleshooting](#troubleshooting)

---

## 📖 Overview

TaskHub is a full-stack web application that allows users to:
- **Register & Login** with secure JWT-based authentication
- **Create, Read, Update, Delete (CRUD)** tasks
- **Search & Filter** tasks by title
- **Track task completion** with visual indicators
- **Manage profile** information

The application is designed with scalability in mind and can handle growth from a few users to thousands.

---

## ✨ Features

### Frontend
- ✅ Responsive design (works on mobile, tablet, desktop)
- ✅ Beautiful gradient UI with Tailwind CSS
- ✅ Real-time form validation (client-side + server-side)
- ✅ Protected dashboard (login required)
- ✅ Task management with CRUD operations
- ✅ Search & filter functionality
- ✅ Task completion tracking with stats
- ✅ Error handling with user-friendly messages
- ✅ Loading states and animations

### Backend
- ✅ RESTful API with Express.js
- ✅ JWT authentication (12-hour tokens)
- ✅ Password hashing with bcrypt
- ✅ MongoDB for data persistence
- ✅ Input validation (server-side)
- ✅ Authorization middleware (protected routes)
- ✅ CORS enabled for frontend integration
- ✅ Error handling with proper HTTP status codes

### Security
- ✅ Bcrypt password hashing (10 salt rounds)
- ✅ JWT-based token authentication
- ✅ Protected routes requiring valid tokens
- ✅ Input validation on both client & server
- ✅ No sensitive data in error messages
- ✅ Secure token storage in localStorage

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 18.2.0 | UI library |
| Vite | 5.2.0 | Build tool & dev server |
| Tailwind CSS | 3.3.6 | Styling & responsive design |
| Axios | 1.4.0 | HTTP client for API calls |
| React Router | 6.14.1 | Client-side routing |

### Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| Node.js | 18+ | JavaScript runtime |
| Express.js | 4.18.2 | Web framework |
| MongoDB | 7.3.1+ | NoSQL database |
| Mongoose | 7.3.1 | MongoDB ODM |
| JWT | 9.0.0 | Authentication tokens |
| Bcrypt | 5.1.0 | Password hashing |
| CORS | 2.8.5 | Cross-origin requests |
| Express Validator | 7.0.1 | Input validation |

---

## 📁 Project Structure

```
assignment/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── middleware/
│   │   └── auth.js               # JWT verification middleware
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── Task.js               # Task schema
│   ├── routes/
│   │   ├── auth.js               # Auth endpoints (register, login)
│   │   ├── profile.js            # Profile endpoints (get, update)
│   │   └── tasks.js              # Task CRUD endpoints
│   ├── server.js                 # Express app setup & startup
│   ├── package.json              # Backend dependencies
│   ├── .env.example              # Environment variables template
│   └── postman_collection.json   # API testing collection
│
├── frontend/
│   ├── public/
│   │   └── (static files)
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProtectedRoute.jsx    # Auth guard for routes
│   │   │   └── TaskItem.jsx          # Individual task component
│   │   ├── pages/
│   │   │   ├── Login.jsx             # Login page
│   │   │   ├── Register.jsx          # Registration page
│   │   │   └── Dashboard.jsx         # Main dashboard with tasks
│   │   ├── services/
│   │   │   └── api.js                # Axios instance with interceptors
│   │   ├── App.jsx                   # Main app component & routing
│   │   ├── main.jsx                  # React entry point
│   │   └── index.css                 # Global styles
│   ├── index.html                    # HTML template
│   ├── vite.config.js                # Vite configuration
│   ├── tailwind.config.cjs           # Tailwind configuration
│   ├── postcss.config.cjs            # PostCSS configuration
│   └── package.json                  # Frontend dependencies
│
├── .env                              # (DO NOT COMMIT) Environment variables
├── .gitignore                        # Git ignore rules
├── README.md                         # This file
└── TESTING_REPORT.md                 # Detailed testing results
```

---

## 📦 Prerequisites

Before starting, ensure you have the following installed:

### Required Software
- **Node.js**: v16.0.0 or higher ([Download](https://nodejs.org/))
- **npm**: v8.0.0 or higher (comes with Node.js)
- **MongoDB**: v5.0 or higher ([Download](https://www.mongodb.com/try/download/community))
  - OR use **MongoDB Atlas** (cloud): https://www.mongodb.com/cloud/atlas (Recommended for production)
- **Git**: For version control

### Verify Installation
```powershell
node --version      # Should show v16.0.0 or higher
npm --version       # Should show v8.0.0 or higher
mongod --version    # Should show MongoDB version
```

---

## 🚀 Installation & Setup Guide

### Step 1: Clone or Download the Project

```powershell
# If cloning from GitHub
git clone <repository-url>
cd assignment

# OR if downloading as ZIP
# Extract the ZIP file and navigate to the folder
cd assignment
```

### Step 2: Setup MongoDB

#### Option A: Local MongoDB (Development)

1. **Start MongoDB server**:
   ```powershell
   # On Windows, if MongoDB is installed as a service:
   # It should start automatically
   
   # Or start manually:
   mongod
   ```

   The server will run on `mongodb://localhost:27017`

#### Option B: MongoDB Atlas (Recommended for Production)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority`)
5. Note this URL - you'll need it in Step 3

### Step 3: Setup Backend

1. **Navigate to backend directory**:
   ```powershell
   cd backend
   ```

2. **Install dependencies**:
   ```powershell
   npm install
   ```

3. **Create `.env` file** from `.env.example`:
   ```powershell
   # Copy the example file
   Copy-Item .env.example .env
   ```

4. **Edit `.env` file** with your configuration:
   ```env
   # Local MongoDB
   MONGO_URI=mongodb://localhost:27017/assignment_db
   
   # OR MongoDB Atlas
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/assignment_db?retryWrites=true&w=majority
   
   # JWT Secret (use a random string, min 32 characters)
   JWT_SECRET=your_super_secret_key_change_this_to_something_random_12345
   
   # Server port
   PORT=5000
   ```

   > **⚠️ Important**: Change `JWT_SECRET` to a long random string. Example:
   > ```
   > JWT_SECRET=aB3$xY9@mK2#pQ8vN7&zL4!wR5^cT6(hS1)
   > ```

5. **Start backend server**:
   ```powershell
   npm run dev
   ```

   Expected output:
   ```
   Server started on port 5000
   MongoDB connected
   ```

   **Backend is running at**: `http://localhost:5000`

### Step 4: Setup Frontend (New Terminal/PowerShell)

1. **Navigate to frontend directory** (from project root):
   ```powershell
   cd frontend
   ```

2. **Install dependencies**:
   ```powershell
   npm install
   ```

3. **Start frontend dev server**:
   ```powershell
   npm run dev
   ```

   Expected output:
   ```
   VITE v5.4.21 ready in XXX ms
   ➜ Local: http://localhost:3000/
   ```

   **Frontend is running at**: `http://localhost:3000`

---

## 🎯 Running the Application

Once both servers are running:

1. **Open your browser** and go to: `http://localhost:3000`
2. You should see the **TaskHub login page**
3. Click **"Create one"** to create a new account
4. Fill in the registration form:
   - Name: `John Doe` (or your name)
   - Email: `john@example.com` (any email)
   - Password: `password123` (min 6 characters)
5. Click **"Create Account"**
6. You'll be automatically logged in and redirected to the **Dashboard**
7. Start creating and managing your tasks!

### Quick Test

**Test the app with these steps**:
1. Create a task: `"Buy groceries"`
2. Add description: `"Milk, eggs, bread"`
3. Click **"+ Add Task"** button
4. Task appears in the list
5. Check the checkbox to mark as completed
6. Click **"✎ Edit"** to modify the task title
7. Click **"🗑 Delete"** to remove the task
8. Use the search bar to find tasks by title

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### 1. Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### 2. Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Profile Endpoints (Requires Authentication)

#### 3. Get User Profile
```http
GET /api/profile
Authorization: Bearer <token>
```

**Response**:
```json
{
  "_id": "691d56fbeb95d7a53b890541",
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2025-11-19T05:34:51.178Z"
}
```

#### 4. Update User Profile
```http
PUT /api/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Doe"
}
```

### Task Endpoints (Requires Authentication)

#### 5. Create Task
```http
POST /api/tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}
```

**Response**:
```json
{
  "_id": "691d570ceb95d7a53b890548",
  "user": "691d56fbeb95d7a53b890541",
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false,
  "createdAt": "2025-11-19T05:35:08.418Z"
}
```

#### 6. Get All Tasks
```http
GET /api/tasks
Authorization: Bearer <token>
```

Optional query parameter for search:
```http
GET /api/tasks?q=groceries
Authorization: Bearer <token>
```

#### 7. Update Task
```http
PUT /api/tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Buy groceries and cook",
  "description": "Updated description",
  "completed": true
}
```

#### 8. Delete Task
```http
DELETE /api/tasks/:id
Authorization: Bearer <token>
```

---

## 📝 Usage Examples

### Using Postman to Test API

1. **Download Postman**: https://www.postman.com/downloads/
2. **Import Collection**: `backend/postman_collection.json`
3. **Test endpoints**:
   - Register → Get token
   - Use token in Authorization header
   - Test all CRUD endpoints

### Using cURL (Command Line)

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'

# Get Profile (replace <token> with actual token)
curl -X GET http://localhost:5000/api/profile \
  -H "Authorization: Bearer <token>"

# Create Task
curl -X POST http://localhost:5000/api/tasks \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy milk","description":"From store"}'
```

---

## 🌐 Deployment Guide

### Deploy Frontend to Vercel (Recommended)

1. **Install Vercel CLI**:
   ```powershell
   npm install -g vercel
   ```

2. **Build frontend**:
   ```powershell
   cd frontend
   npm run build
   ```

3. **Deploy to Vercel**:
   ```powershell
   vercel
   ```

4. **Set environment variable** in Vercel dashboard:
   ```
   VITE_API_URL=https://your-backend-url.com
   ```

### Deploy Backend to Railway/Heroku

#### Option A: Railway (Recommended)

1. Go to https://railway.app
2. Connect GitHub repository
3. Add environment variables:
   - `MONGO_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: Your secret key
   - `PORT`: 3000 (Railway default)
4. Deploy

#### Option B: Heroku

1. **Install Heroku CLI**: https://devcenter.heroku.com/articles/heroku-cli
2. **Login**:
   ```powershell
   heroku login
   ```

3. **Create app**:
   ```powershell
   heroku create your-app-name
   ```

4. **Set environment variables**:
   ```powershell
   heroku config:set MONGO_URI=your_mongodb_uri
   heroku config:set JWT_SECRET=your_secret_key
   ```

5. **Deploy**:
   ```powershell
   git push heroku main
   ```

### Database: MongoDB Atlas

1. Go to https://www.mongodb.com/cloud/atlas
2. Create account & cluster (free tier available)
3. Add IP whitelist: `0.0.0.0/0` (for development)
4. Create database user with username & password
5. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/dbname`
6. Update backend `.env` with this URL

---

## 📈 Scaling & Architecture

### Current Architecture (Single Server)

```
┌─────────────────────────────────────┐
│      Browser / Frontend (React)     │
│   http://localhost:3000             │
└──────────────┬──────────────────────┘
               │
               │ HTTPS
               │
┌──────────────▼──────────────────────┐
│   Express.js API Server             │
│   http://localhost:5000             │
│   - Authentication                  │
│   - Task Management                 │
│   - User Profile                    │
└──────────────┬──────────────────────┘
               │
               │ TCP
               │
┌──────────────▼──────────────────────┐
│  MongoDB Database                   │
│  mongodb://localhost:27017          │
└─────────────────────────────────────┘
```

### How to Scale for Production

#### Level 1: Basic Security (Current)
- ✅ JWT authentication
- ✅ Password hashing
- ✅ CORS enabled

#### Level 2: Add Security & Performance (Recommended)
```bash
# Install additional middleware
npm install helmet express-rate-limit morgan
```

Update `backend/server.js`:
```javascript
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')
const morgan = require('morgan')

app.use(helmet()) // Security headers
app.use(morgan('combined')) // Logging
app.use(rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
}))
```

#### Level 3: Database Optimization
1. **Add indexes** for frequently searched fields:
   ```javascript
   // In models/User.js
   UserSchema.index({ email: 1 }) // Speed up email lookups
   
   // In models/Task.js
   TaskSchema.index({ user: 1, createdAt: -1 }) // Speed up task queries
   ```

2. **Use MongoDB Atlas** with connection pooling
3. **Enable backups** in MongoDB Atlas

#### Level 4: Advanced Scaling
- **Load Balancing**: Deploy multiple backend instances behind NGINX
- **Caching**: Add Redis for session caching
- **CDN**: Serve frontend static files via CloudFlare/Cloudflare
- **Monitoring**: Add Datadog/New Relic for performance tracking
- **CI/CD**: Use GitHub Actions for automated testing & deployment

```yaml
# GitHub Actions Workflow Example (.github/workflows/deploy.yml)
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Production
        run: |
          npm install
          npm run build
          # Deploy commands
```

#### Level 5: Microservices (Enterprise Scale)
- Split into services: Auth Service, Task Service, User Service
- Use message queues (RabbitMQ/Kafka) for async tasks
- Containerize with Docker & orchestrate with Kubernetes
- Add API gateway (Kong/AWS API Gateway)

### Recommended Production Stack

```
┌─────────────────────────────────────────────┐
│          Client (React) - Vercel            │
│         + Cloudflare CDN + caching          │
└────────────────────┬────────────────────────┘
                     │
         ┌───────────┴───────────┐
         │                       │
    ┌────▼────┐            ┌─────▼─────┐
    │  Nginx   │  Load      │  Nginx    │
    │ (Proxy)  │  Balance   │ (Proxy)   │
    └────┬────┘            └─────┬─────┘
         │                       │
    ┌────▼─────────────┬────────▼─────┐
    │  Node.js 1       │  Node.js 2    │
    │  Railway/Heroku  │  Railway/Heroku
    └────┬─────────────┴────────┬─────┘
         │                      │
         └──────────┬───────────┘
                    │
         ┌──────────▼──────────┐
         │  MongoDB Atlas      │
         │  (Managed Database) │
         └─────────────────────┘
         
         + Redis Cache Layer
         + Datadog Monitoring
         + Sentry Error Tracking
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. "MongoDB connection error"

**Problem**: Backend can't connect to MongoDB

**Solutions**:
- Make sure `mongod` is running locally OR MongoDB Atlas connection string is correct
- Check `.env` file has correct `MONGO_URI`
- Verify MongoDB is installed: `mongod --version`
- If using MongoDB Atlas, check IP whitelist includes your IP

```powershell
# Test MongoDB connection
mongo mongodb://localhost:27017
```

#### 2. "Cannot find module 'tailwindcss'"

**Problem**: Tailwind CSS is not installed

**Solution**:
```powershell
cd frontend
npm install -D tailwindcss@3.3.6 postcss autoprefixer
```

#### 3. "Port 5000 already in use"

**Problem**: Backend port is occupied

**Solution**:
```powershell
# Kill process on port 5000
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process -Force

# OR change PORT in .env to different port (e.g., 5001)
```

#### 4. "Port 3000 already in use"

**Problem**: Frontend port is occupied

**Solution**:
```powershell
# Kill process on port 3000
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force

# OR start with different port
npm run dev -- --port 3001
```

#### 5. "CORS error: Access-Control-Allow-Origin"

**Problem**: Frontend can't access backend API

**Solution**:
- Make sure backend `.env` is configured
- Check CORS is enabled in `backend/server.js`:
  ```javascript
  app.use(cors())
  ```
- Ensure frontend is calling correct API URL: `http://localhost:5000`

#### 6. "Invalid token" when logging in

**Problem**: JWT token is invalid or expired

**Solution**:
- Clear browser localStorage: Open DevTools (F12) → Application → LocalStorage → Delete `token`
- Logout and login again
- Check `JWT_SECRET` in `.env` hasn't changed

#### 7. "Cannot POST /api/auth/register"

**Problem**: Backend server isn't running

**Solution**:
```powershell
cd backend
npm run dev
# Check output shows: "Server started on port 5000"
```

#### 8. "npm ERR! code ENOENT"

**Problem**: Dependencies not installed

**Solution**:
```powershell
cd frontend
npm install

cd ../backend
npm install
```

---

## 📞 Support & Resources

### Official Documentation
- **React**: https://react.dev
- **Express.js**: https://expressjs.com
- **MongoDB**: https://docs.mongodb.com
- **Tailwind CSS**: https://tailwindcss.com
- **Vite**: https://vitejs.dev

### Useful Tools
- **Postman**: API testing → https://postman.com
- **MongoDB Compass**: GUI for MongoDB → https://www.mongodb.com/products/tools/compass
- **VS Code**: Code editor → https://code.visualstudio.com

### Getting Help
- Check this README's **Troubleshooting** section
- Review `TESTING_REPORT.md` for detailed test results
- Check backend logs in terminal for error messages
- Use browser DevTools (F12) to see frontend errors

---

## 📄 License & Attribution

This project is provided as-is for educational purposes. Feel free to modify and use for your own projects.

---

## ✅ Checklist for Setup

Use this checklist to ensure everything is set up correctly:

- [ ] Node.js and npm installed
- [ ] MongoDB installed or MongoDB Atlas account created
- [ ] Project cloned/extracted
- [ ] Backend `.env` file created with `MONGO_URI` and `JWT_SECRET`
- [ ] Backend dependencies installed: `npm install`
- [ ] Backend running: `npm run dev` (shows "Server started on port 5000")
- [ ] Frontend dependencies installed: `npm install`
- [ ] Frontend running: `npm run dev` (shows "http://localhost:3000")
- [ ] Can access http://localhost:3000 in browser
- [ ] Can register new account
- [ ] Can login successfully
- [ ] Can create, read, update, delete tasks
- [ ] Can search tasks
- [ ] Can logout

---

**Last Updated**: November 19, 2025
**Version**: 1.0.0
**Status**: ✅ Production Ready
