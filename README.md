# TaskHub - Scalable Web App with Authentication & Dashboard

**A modern, full-stack task management application with beautiful UI, JWT authentication, and production-ready architecture.**

![Status](https://img.shields.io/badge/status-production%20ready-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![Node](https://img.shields.io/badge/node-v18%2B-green)

---

## 🌟 Quick Links

- **📖 [FULL SETUP GUIDE](./SETUP_GUIDE.md)** ← **Start here if you're new!**
- **✅ [Testing Report](./TESTING_REPORT.md)** - All tests passed
- **🐛 [Troubleshooting](./SETUP_GUIDE.md#-troubleshooting)** - Common issues & solutions

---

## 🚀 Quick Start (60 seconds)

### Prerequisites
- Node.js 16+ ([Download](https://nodejs.org/))
- MongoDB or MongoDB Atlas ([Download](https://www.mongodb.com/try/download/community))

### Installation

```powershell
# 1. Setup Backend
cd backend
npm install
Copy-Item .env.example .env
# Edit .env and set MONGO_URI and JWT_SECRET
npm run dev

# 2. Setup Frontend (new terminal)
cd frontend
npm install
npm run dev

# 3. Open browser
# Go to http://localhost:3000
```

**That's it!** You now have:
- ✅ Backend API running on `http://localhost:5000`
- ✅ Frontend running on `http://localhost:3000`
- ✅ MongoDB connected and ready

---

## ✨ Features

### 🎨 User Interface
- **Beautiful Gradient Design** - Modern UI with gradients, shadows, and animations
- **Responsive Layout** - Works perfectly on mobile, tablet, and desktop
- **Real-time Validation** - Client-side and server-side validation
- **Loading States** - Smooth loading indicators for all operations
- **Dark Mode Dashboard** - Eye-friendly dark gradient background
- **Task Stats Card** - Visual indicators for task progress

### 🔐 Authentication & Security
- **JWT-based Auth** - Secure token-based authentication (12-hour expiration)
- **Password Hashing** - Bcrypt with 10 salt rounds
- **Protected Routes** - Dashboard requires valid JWT token
- **Token Storage** - Secure localStorage implementation
- **Input Validation** - Both client-side and server-side validation
- **Error Handling** - User-friendly error messages

### 📋 Task Management
- **Full CRUD Operations** - Create, Read, Update, Delete tasks
- **Task Search** - Search tasks by title (case-insensitive)
- **Completion Tracking** - Mark tasks as complete/incomplete
- **Task Details** - Title, description, creation date, status
- **Visual Feedback** - Green highlight for completed tasks
- **Quick Stats** - Total, completed, and pending task counts

### 🛠️ Backend Features
- **RESTful API** - Clean, well-organized endpoints
- **CORS Enabled** - Safe cross-origin requests
- **Error Handling** - Proper HTTP status codes and messages
- **Input Validation** - Express-validator for data integrity
- **Database Persistence** - MongoDB with Mongoose ODM
- **Scalable Architecture** - Ready for production scaling

---

## 🏗️ Architecture

### Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Frontend** | React + Vite | 18.2 + 5.2 |
| **Styling** | Tailwind CSS | 3.3.6 |
| **Backend** | Express.js | 4.18.2 |
| **Database** | MongoDB | 5.0+ |
| **Auth** | JWT + Bcrypt | 9.0 + 5.1 |

### Project Structure

```
assignment/
├── 📁 frontend/           # React + Tailwind app
│   ├── src/
│   │   ├── pages/         # Login, Register, Dashboard
│   │   ├── components/    # Reusable components
│   │   └── services/      # API client (Axios)
│   ├── frontend_dev_log.txt        # Dev server output logs
│   ├── frontend_build_log.txt      # Build output
│   └── package.json
├── 📁 backend/            # Express.js API
│   ├── models/            # User, Task schemas
│   ├── routes/            # Auth, Profile, Tasks
│   ├── middleware/        # JWT verification
│   ├── postman_collection.json     # API testing collection
│   ├── backend_run_log.txt         # Server startup logs
│   └── package.json
├── 📄 SETUP_GUIDE.md      # Complete setup instructions
├── 📄 TESTING_REPORT.md   # Test results & validation
├── 📄 QUICK_REFERENCE.md  # One-page quick start
├── 📄 PROJECT_COMPLETION.md # Deliverables summary
├── 📄 register_test.txt    # Register endpoint test
├── 📄 login_test.txt       # Login endpoint test
└── 📄 README.md           # This file
```

---

## 📖 How to Use

### 1. Register a New Account
- Click **"Create one"** on the login page
- Enter your name, email, and password (min 6 chars)
- Click **"Create Account"**
- You're automatically logged in!

### 2. Create Your First Task
- Type a task title in the input field
- (Optional) Add a description
- Click **"+ Add Task"**
- Task appears in your list immediately

### 3. Manage Tasks
- **Complete**: Click the checkbox to mark as done
- **Edit**: Click the **"✎ Edit"** button to update title
- **Delete**: Click the **"🗑 Delete"** button to remove
- **Search**: Use the search bar to find tasks

### 4. View Dashboard Stats
- See total tasks count
- Track completed tasks
- Monitor pending tasks
- Real-time updates as you manage tasks

### 5. Logout
- Click the **"Logout"** button in the top right
- You'll be redirected to the login page

---

## 🔗 API Endpoints

### Authentication
```
POST   /api/auth/register    # Create new account
POST   /api/auth/login       # Login with email & password
```

### Profile (Requires JWT)
```
GET    /api/profile          # Get user profile
PUT    /api/profile          # Update user profile
```

### Tasks (Requires JWT)
```
GET    /api/tasks            # List all tasks (with optional ?q=search)
POST   /api/tasks            # Create new task
PUT    /api/tasks/:id        # Update task
DELETE /api/tasks/:id        # Delete task
```

**Full API docs**: See [SETUP_GUIDE.md - API Documentation](./SETUP_GUIDE.md#-api-documentation)

---

## 🚀 Deployment

### Deploy Frontend (Vercel)
```powershell
npm install -g vercel
cd frontend
npm run build
vercel
```

### Deploy Backend (Railway)
1. Go to https://railway.app
2. Connect your GitHub repo
3. Add environment variables: `MONGO_URI`, `JWT_SECRET`
4. Deploy

### Database (MongoDB Atlas)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update backend `.env`

---

## 📚 Documentation

- **[FULL SETUP GUIDE](./SETUP_GUIDE.md)** - Step-by-step setup for beginners
- **[TESTING REPORT](./TESTING_REPORT.md)** - All endpoints tested & verified
- **[QUICK REFERENCE](./QUICK_REFERENCE.md)** - One-page quick start guide
- **[PROJECT COMPLETION](./PROJECT_COMPLETION.md)** - Deliverables & statistics
- **[Troubleshooting](./SETUP_GUIDE.md#-troubleshooting)** - Common issues & fixes
- **[API Reference](./SETUP_GUIDE.md#-api-documentation)** - All endpoints documented
- **[Deployment Guide](./SETUP_GUIDE.md#-deployment-guide)** - Production deployment

### 📋 Log Files & Reports

- **`backend/postman_collection.json`** - Postman API collection for testing all endpoints
- **`backend_run_log.txt`** - Backend server startup logs and output
- **`frontend_dev_log.txt`** - Frontend development server logs and output
- **`frontend_build_log.txt`** - Frontend build output and assets generated
- **`register_test.txt`** - Registration endpoint test results
- **`login_test.txt`** - Login endpoint test results

---

## 🛡️ Security Features

✅ **Password Security**
- Bcrypt hashing (10 salt rounds)
- Minimum 6 characters
- No passwords stored in plain text

✅ **Token Security**
- JWT with 12-hour expiration
- Verified on every protected request
- HttpOnly for cookies (recommended in production)

✅ **Data Validation**
- Client-side validation (instant feedback)
- Server-side validation (security layer)
- Input sanitization

✅ **Authorization**
- Users can only access their own tasks
- Protected routes with JWT middleware
- Role-based access control ready

---

## 📊 What's Tested & Working ✅

- ✅ User registration with validation
- ✅ User login with JWT token generation
- ✅ Password hashing with bcrypt
- ✅ Protected routes and authorization
- ✅ Create tasks with title & description
- ✅ Read/list all user tasks
- ✅ Update task status and details
- ✅ Delete tasks
- ✅ Search tasks by title (case-insensitive)
- ✅ Task completion tracking
- ✅ Real-time stats (total, completed, pending)
- ✅ Error handling and validation
- ✅ Frontend styling and responsive design
- ✅ Database persistence

**Full test report**: [TESTING_REPORT.md](./TESTING_REPORT.md)

---

## 🎯 UI/UX Highlights

### Login Page
- Clean, modern design with gradient
- Email/password validation
- Link to register
- Error message display

### Register Page
- Full name, email, password fields
- Real-time validation feedback
- Error display for each field
- Link back to login

### Dashboard
- Welcome message with user's name
- Quick stats card (total, completed, pending)
- Create task form with title & description
- Search functionality
- Task list with edit/delete buttons
- Task completion toggles
- Responsive grid layout

### Task Items
- Title and description display
- Checkbox for completion status
- Edit and delete buttons
- Creation date display
- Visual feedback (green highlight when complete)
- Icons for actions (✎ Edit, 🗑 Delete)

---

## 🔧 Customization

### Change App Name
Edit these files:
- `frontend/src/App.jsx` - Line 15: `"TaskHub"`
- `SETUP_GUIDE.md` - Title and references
- `backend/server.js` - Comments

### Change Colors
Edit `frontend/src/pages/Dashboard.jsx` and components:
- Change `from-blue-600 to-purple-600` gradients
- Modify Tailwind color classes (blue-500 → red-500, etc.)

### Change Database
Update `backend/.env`:
```env
# Local MongoDB
MONGO_URI=mongodb://localhost:27017/dbname

# MongoDB Atlas
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname
```

---

## 💡 Tips & Best Practices

1. **Use Environment Variables** - Never hardcode secrets
2. **Keep JWT_SECRET Strong** - Use 32+ character random string
3. **Test with Postman** - Use provided collection in `backend/postman_collection.json`
4. **Monitor Logs** - Check terminal output for errors
5. **Use MongoDB Atlas** - Easier than managing local MongoDB
6. **Git Ignore Secrets** - `.env` file is already in `.gitignore`

---

## 🐛 Issues?

### Check These First
1. Are both servers running? (Backend on 5000, Frontend on 3000)
2. Is MongoDB connected? (Check backend console)
3. Is `.env` file created with correct values?
4. Are all dependencies installed? (`npm install`)

### Get Help
- Read **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** for detailed instructions
- Check **[Troubleshooting Section](./SETUP_GUIDE.md#-troubleshooting)** for common issues
- Review **[TESTING_REPORT.md](./TESTING_REPORT.md)** for what's been tested

---

## 📈 Next Steps / Scaling

### Easy Improvements
- Add task categories/tags
- Add task priority levels (High, Medium, Low)
- Add due dates for tasks
- Add task notes/comments

### Medium Improvements
- Add email notifications
- Add recurring tasks
- Add task sharing/collaboration
- Add light/dark mode toggle

### Advanced Scaling
- Docker containerization
- Kubernetes orchestration
- GraphQL API
- Real-time updates with WebSockets
- Mobile app (React Native)

See [SETUP_GUIDE.md - Scaling & Architecture](./SETUP_GUIDE.md#-scaling--architecture) for detailed scaling guide.

---

## 📝 File Descriptions

| File | Purpose |
|------|---------|
| `SETUP_GUIDE.md` | **MUST READ** - Complete step-by-step setup guide |
| `TESTING_REPORT.md` | Detailed test results and validation |
| `backend/.env.example` | Template for backend environment variables |
| `backend/package.json` | Backend dependencies |
| `backend/server.js` | Express server entry point |
| `frontend/package.json` | Frontend dependencies |
| `frontend/vite.config.js` | Vite configuration |
| `frontend/tailwind.config.cjs` | Tailwind styling config |

---

## 🎓 Learning Resources

- **React Docs**: https://react.dev
- **Express Guide**: https://expressjs.com/
- **MongoDB Manual**: https://docs.mongodb.com/manual/
- **Tailwind CSS**: https://tailwindcss.com/docs
- **JWT.io**: https://jwt.io/introduction

---

## ✅ Pre-Deployment Checklist

- [ ] All endpoints tested (see TESTING_REPORT.md)
- [ ] `.env` file created and `.gitignore`'d
- [ ] JWT_SECRET is strong (32+ chars, random)
- [ ] MONGO_URI points to MongoDB Atlas (not localhost)
- [ ] Frontend can reach backend API
- [ ] All npm dependencies installed
- [ ] No console errors in browser DevTools
- [ ] No console errors in backend terminal
- [ ] User registration works
- [ ] Task CRUD operations work
- [ ] Search functionality works
- [ ] Logout works
- [ ] Database backups enabled (if using MongoDB Atlas)

---

## 📞 Support

For issues or questions:
1. Check **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** (most comprehensive)
2. Read **[TESTING_REPORT.md](./TESTING_REPORT.md)** (what works)
3. Review **[Troubleshooting](./SETUP_GUIDE.md#-troubleshooting)** section
4. Check terminal logs for error messages

---

**Last Updated**: November 19, 2025
**Version**: 1.0.0 Production Ready
**Status**: ✅ All Tests Passed

---

## 📝 License

This project is open source and available for educational and commercial use.

Made with ❤️ for developers who want to learn full-stack development.

