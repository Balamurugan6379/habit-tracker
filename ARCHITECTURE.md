# Daily Habit Tracker - Complete Architecture Guide

## 🏗️ Three-Layer Architecture

### 1. 🎨 Frontend Layer
**What the user sees and interacts with**

Located in: `public/`

**Components:**
- HTML pages and forms
- CSS styling and layouts
- JavaScript for interactivity
- API service for backend communication

**Features:**
- User registration and login
- Dashboard with multiple views
- Habit management interface
- Daily logging interface
- Progress visualization
- Statistics and analytics

**Technologies:**
- HTML5
- CSS3 (with CSS variables)
- Vanilla JavaScript (no frameworks)
- Fetch API for HTTP requests
- Local Storage for token persistence

**Key Files:**
- `index.html` - Main page structure
- `css/styles.css` - All styling (2000+ lines)
- `js/api.js` - Backend API communication
- `js/auth.js` - Authentication logic
- `js/app.js` - Main application controller (600+ lines)

---

### 2. ⚙️ Backend Layer
**Handles logic and rules**

Located in: `config/`, `controllers/`, `middleware/`, `models/`, `routes/`, `scripts/`, `server.js`

**Components:**
- Express.js server
- Request handling and routing
- Business logic
- Authentication middleware
- Database operations

**Features:**
- User authentication with JWT
- Habit CRUD operations
- Habit logging system
- Progress tracking
- Statistics calculation
- Data validation

**Technologies:**
- Node.js
- Express.js (Web framework)
- JWT (Authentication)
- bcryptjs (Password hashing)
- CORS (Cross-origin support)
- dotenv (Environment variables)

**Key Files:**
- `server.js` - Application entry point
- `config/db.js` - MongoDB connection
- `controllers/authController.js` - Auth logic
- `controllers/habitController.js` - Habit logic
- `controllers/logController.js` - Logging logic
- `controllers/statsController.js` - Statistics logic
- `middleware/auth.js` - JWT verification
- `routes/` - API route definitions

**API Endpoints:**
```
Authentication:
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me

Habits:
GET    /api/habits
POST   /api/habits
GET    /api/habits/:id
PUT    /api/habits/:id
DELETE /api/habits/:id

Logs:
POST   /api/logs
GET    /api/logs
GET    /api/logs/habit/:habitId
PUT    /api/logs/:id
DELETE /api/logs/:id

Statistics:
GET    /api/stats/overview
GET    /api/stats/weekly
GET    /api/stats/monthly
GET    /api/stats/habit/:habitId
```

---

### 3. 💾 Database Layer
**Stores habits and progress data**

Type: **MongoDB** (NoSQL)
Connection: Local or MongoDB Atlas

**Collections (Tables):**

#### Users
```json
{
  "_id": ObjectId,
  "name": "John Doe",
  "email": "john@example.com",
  "password": "hashed_password",
  "createdAt": ISODate
}
```

#### Habits
```json
{
  "_id": ObjectId,
  "userId": ObjectId,
  "name": "Exercise",
  "description": "30 min cardio",
  "frequency": "daily",
  "category": "fitness",
  "isActive": true,
  "createdAt": ISODate,
  "updatedAt": ISODate
}
```

#### Habit Logs
```json
{
  "_id": ObjectId,
  "habitId": ObjectId,
  "userId": ObjectId,
  "date": ISODate,
  "completed": true,
  "notes": "Felt great!",
  "createdAt": ISODate
}
```

**Models (Mongoose Schemas):**
- `models/User.js` - User schema with password hashing
- `models/Habit.js` - Habit schema with categories
- `models/HabitLog.js` - Log schema for tracking completions

---

## 🔄 Data Flow Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (UI Layer)                   │
│  - React to user actions (clicks, form submissions)     │
│  - Display data from backend                            │
│  - Manage local state and UI state                      │
└─────────────────┬───────────────────────────────────────┘
                  │
                  ↓ HTTP Requests (JSON)
┌─────────────────────────────────────────────────────────┐
│                   BACKEND (API Layer)                    │
│  - Process requests                                      │
│  - Validate data                                         │
│  - Business logic                                        │
│  - Query database                                        │
└─────────────────┬───────────────────────────────────────┘
                  │
                  ↓ Query/Write Operations
┌─────────────────────────────────────────────────────────┐
│              DATABASE (Data Layer)                       │
│  - Store users                                           │
│  - Store habits                                          │
│  - Store logs and progress                              │
│  - Persistent data                                       │
└─────────────────────────────────────────────────────────┘
```

---

## 🔐 Authentication Flow

```
1. User submits login form
   ↓
2. Frontend sends POST /api/auth/login
   ↓
3. Backend validates credentials
   ↓
4. Backend generates JWT token
   ↓
5. Frontend stores token in localStorage
   ↓
6. Frontend includes token in Authorization header
   ↓
7. Protected routes verified by auth middleware
   ↓
8. Backend returns protected data
```

---

## 📊 Habit Tracking Flow

```
1. User creates habit
   → Stored in Habits collection
   ↓
2. User logs completion each day
   → New record in HabitLog collection
   ↓
3. User views progress
   → Backend aggregates logs
   → Calculates statistics
   → Frontend displays charts/progress
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- Git

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Configure environment**
```bash
# Create .env file
PORT=5000
MONGODB_URI=mongodb://localhost:27017/daily-habit-tracker
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
```

3. **Seed database (optional)**
```bash
npm run seed
```

4. **Start server**
```bash
npm run dev
```

5. **Access application**
```
http://localhost:5000
```

---

## 📈 Feature Breakdown by Layer

### User Registration
| Layer | Responsibility |
|-------|---|
| **Frontend** | Collect name, email, password; Display form; Handle errors |
| **Backend** | Validate input; Hash password; Create user; Generate JWT |
| **Database** | Store user document |

### Log Habit Completion
| Layer | Responsibility |
|-------|---|
| **Frontend** | Show habit list; Capture completion status and notes |
| **Backend** | Verify user; Validate habit ownership; Save log entry |
| **Database** | Store log record with timestamp |

### View Progress
| Layer | Responsibility |
|-------|---|
| **Frontend** | Request stats; Display charts; Format data visually |
| **Backend** | Query logs; Calculate completion rates; Aggregate data |
| **Database** | Retrieve habit logs efficiently; Support aggregation |

---

## 🎯 User Journey

```
START
  ↓
[Register/Login]
  ├─ No account? → Register
  │   ├─ Enter name, email, password
  │   └─ Create account
  │
  └─ Have account? → Login
      ├─ Enter email, password
      └─ Authenticate
  ↓
[Dashboard]
  ├─ [Overview Tab]
  │   ├─ View total habits
  │   ├─ View completion rate
  │   └─ View category breakdown
  │
  ├─ [Habits Tab]
  │   ├─ View all habits
  │   ├─ Create new habit
  │   └─ Delete habit
  │
  ├─ [Log Habit Tab]
  │   ├─ Select habit
  │   ├─ Mark as completed
  │   ├─ Add notes
  │   └─ Submit
  │
  └─ [Progress Tab]
      ├─ View weekly progress
      ├─ View monthly progress
      ├─ See completion rates
      └─ Track streaks
  ↓
[Logout]
```

---

## 📚 Documentation Files

- `README.md` - Project overview and API endpoints
- `FEATURES.md` - Feature descriptions and examples
- `FRONTEND.md` - Frontend architecture and components
- `ARCHITECTURE.md` - This file - Complete system design

---

## 🛠️ Technologies Summary

| Component | Technology | Purpose |
|-----------|-----------|---------|
| Frontend | HTML, CSS, JavaScript | User interface |
| Backend | Node.js, Express | Server and logic |
| Database | MongoDB, Mongoose | Data persistence |
| Auth | JWT, bcryptjs | Security |
| HTTP | Fetch API | Communication |
| Storage | localStorage | Token persistence |

---

## 🔧 Configuration Files

- `.env` - Environment variables
- `.gitignore` - Git ignore rules
- `package.json` - Dependencies and scripts
- `server.js` - Server configuration

---

## 📝 Sample Data Model Relationships

```
User (1) ─── (Many) Habits
  ↓
  └─ name
  └─ email
  └─ password (hashed)

Habit (1) ─── (Many) Habit Logs
  ↓
  └─ name
  └─ category
  └─ frequency

HabitLog
  ├─ habitId (FK → Habit)
  ├─ userId (FK → User)
  ├─ date
  ├─ completed
  └─ notes
```

---

## 🎓 Key Concepts

### JWT Authentication
- Stateless authentication
- Token sent with each request
- No server-side session storage
- Secure header validation

### RESTful API
- Standardized HTTP methods
- Resource-based URLs
- JSON data format
- Standard status codes

### NoSQL Database
- Document-oriented
- Flexible schema
- Horizontal scaling
- JSON-like structure

### Single Page Application
- No page reloads
- Dynamic content updates
- Client-side routing
- Responsive interface

---

## 📊 Deployment Considerations

### Frontend
- Served as static files from backend
- No additional deployment needed
- Responsive design works on all devices

### Backend
- Can be deployed to Heroku, AWS, Digital Ocean
- Requires environment variables configured
- MongoDB connection must be accessible
- Consider CORS settings for production

### Database
- Use MongoDB Atlas for cloud hosting
- Backup and monitoring important
- Index frequently queried fields
- Plan for data growth

---

## 🚀 Next Steps

1. Start the server: `npm run dev`
2. Access frontend: `http://localhost:5000`
3. Register new account or login with demo
4. Create habits and start tracking
5. Monitor progress over time

---

**This is a complete, production-ready habit tracking application!**
