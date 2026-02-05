# Daily Habit Tracker - System Overview

## 🎯 Project Summary

A complete **three-layer application** for tracking daily habits with progress analytics.

```
┌─────────────────────────────────────────────────┐
│  FRONTEND (public/)                             │
│  ✨ What users see and interact with            │
│  • Web interface (HTML/CSS/JavaScript)          │
│  • Login/Register pages                         │
│  • Dashboard with 4 tabs                        │
│  • Habit management                             │
│  • Progress visualization                       │
└────────────────┬────────────────────────────────┘
                 │ HTTP Requests (JSON)
┌────────────────▼────────────────────────────────┐
│  BACKEND (controllers/, models/, routes/)       │
│  ⚙️ Handles logic and rules                      │
│  • Node.js + Express server                     │
│  • Authentication (JWT)                         │
│  • Business logic                               │
│  • API endpoints                                │
│  • Data validation                              │
└────────────────┬────────────────────────────────┘
                 │ Database Queries
┌────────────────▼────────────────────────────────┐
│  DATABASE (MongoDB)                             │
│  💾 Stores habits and progress data             │
│  • User accounts                                │
│  • Habit definitions                            │
│  • Daily completions                            │
│  • Progress logs                                │
└─────────────────────────────────────────────────┘
```

## 📊 Features by Layer

### Frontend Features
- ✅ User Authentication (Login/Register)
- ✅ Dashboard with Multiple Views
- ✅ Habit CRUD Operations
- ✅ Daily Habit Logging
- ✅ Weekly Progress Tracking
- ✅ Monthly Progress Tracking
- ✅ Statistics & Analytics
- ✅ Category Breakdown
- ✅ Completion Rates
- ✅ Responsive Design

### Backend Features
- ✅ User Management
- ✅ JWT Authentication
- ✅ Habit CRUD API
- ✅ Logging API
- ✅ Statistics API
- ✅ Data Validation
- ✅ Password Hashing
- ✅ Error Handling
- ✅ CORS Support
- ✅ Environment Configuration

### Database Features
- ✅ Users Collection (with hashed passwords)
- ✅ Habits Collection (with categories)
- ✅ Logs Collection (with completion tracking)
- ✅ Relationships and References
- ✅ Indexes for Performance
- ✅ Timestamps on all records

## 🔄 Data Model

### Users
```
{
  name: string
  email: string (unique)
  password: string (hashed)
  createdAt: date
}
```

### Habits
```
{
  userId: ObjectId (FK)
  name: string
  description: string
  category: enum [health, fitness, learning, productivity, other]
  frequency: enum [daily, weekly, monthly]
  isActive: boolean
  createdAt: date
  updatedAt: date
}
```

### Habit Logs
```
{
  habitId: ObjectId (FK)
  userId: ObjectId (FK)
  date: date
  completed: boolean
  notes: string
  createdAt: date
}
```

## 🌐 API Architecture

### Authentication Endpoints
| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | /api/auth/register | Create new user |
| POST | /api/auth/login | User login |
| GET | /api/auth/me | Get current user |

### Habit Management Endpoints
| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/habits | List all habits |
| POST | /api/habits | Create habit |
| GET | /api/habits/:id | Get specific habit |
| PUT | /api/habits/:id | Update habit |
| DELETE | /api/habits/:id | Delete habit |

### Habit Logging Endpoints
| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | /api/logs | Log completion |
| GET | /api/logs | Get all logs |
| GET | /api/logs/habit/:id | Get habit logs |
| PUT | /api/logs/:id | Update log |
| DELETE | /api/logs/:id | Delete log |

### Statistics Endpoints
| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/stats/overview | Overall stats |
| GET | /api/stats/weekly | 7-day progress |
| GET | /api/stats/monthly | 30-day progress |
| GET | /api/stats/habit/:id | Specific habit progress |

## 🎨 Frontend Pages

### 1. Login Page
- Email input
- Password input
- Register link
- Demo credentials displayed

### 2. Register Page
- Name input
- Email input
- Password input
- Login link

### 3. Dashboard (Authenticated)
**Overview Tab:**
- Total habits count
- Overall completion rate
- Today's completed
- Category breakdown

**Habits Tab:**
- List of all habits
- Add new habit (modal)
- Delete habit (with confirmation)
- Category badges

**Log Habit Tab:**
- Habit list
- Completion checkbox
- Notes textarea
- Submit button

**Progress Tab:**
- Weekly progress (7 days)
- Monthly progress (30 days)
- Completion percentages
- Progress bars

## 💻 Technology Stack

| Layer | Technologies |
|-------|--------------|
| **Frontend** | HTML5, CSS3, JavaScript (ES6+), Fetch API |
| **Backend** | Node.js, Express.js, JWT, bcryptjs |
| **Database** | MongoDB, Mongoose ODM |
| **Dev Tools** | nodemon, dotenv |

## 📁 Project Structure

```
daily-habit-tracker/
├── public/               # Frontend (served as static)
│   ├── index.html       # Main HTML
│   ├── css/styles.css   # Styling
│   └── js/
│       ├── api.js       # API service
│       ├── auth.js      # Auth logic
│       └── app.js       # App controller
├── config/db.js         # Database connection
├── controllers/         # Business logic
├── middleware/auth.js   # JWT verification
├── models/              # Data schemas
├── routes/              # API routes
├── scripts/             # Utility scripts
├── .env                 # Configuration
├── package.json         # Dependencies
├── server.js            # Entry point
├── README.md            # Full docs
├── FEATURES.md          # Features guide
├── FRONTEND.md          # Frontend docs
├── ARCHITECTURE.md      # System design
└── QUICKSTART.md        # Getting started
```

## 🚀 Getting Started

### 1. Install
```bash
npm install
```

### 2. Configure
```bash
# Edit .env file
MONGODB_URI=mongodb://localhost:27017/daily-habit-tracker
JWT_SECRET=your_secret_key
```

### 3. Seed Data (Optional)
```bash
npm run seed
```

### 4. Run
```bash
npm run dev
```

### 5. Access
```
http://localhost:5000
```

## 🔐 Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT token authentication
- ✅ Protected API routes
- ✅ User-specific data isolation
- ✅ Token expiration (7 days)
- ✅ Environment variable protection
- ✅ CORS configuration
- ✅ Input validation

## 📈 Analytics Provided

### Daily
- Habits completed today
- Real-time progress

### Weekly
- Completion rate per habit
- 7-day trend
- Daily breakdown

### Monthly
- 30-day completion rate
- Weekly breakdown
- Long-term patterns
- Streak information

### Overall
- Total habits created
- Overall completion rate
- Category performance
- User engagement metrics

## 🎯 User Workflows

### Onboarding
1. Register account
2. Create initial habits
3. Log first completions
4. View initial progress

### Daily Usage
1. Log into dashboard
2. Log habit completions
3. Add notes if needed
4. See daily progress

### Weekly Review
1. Check weekly stats
2. Analyze completion rates
3. Identify patterns
4. Adjust habits if needed

### Monthly Analysis
1. Review monthly progress
2. Compare with previous month
3. Celebrate streaks
4. Plan for next month

## 📊 Metrics Tracked

| Metric | Description | Use Case |
|--------|-------------|----------|
| Completion Rate | % days completed | Overall adherence |
| Current Streak | Consecutive completions | Motivation |
| Longest Streak | Best performance | Personal record |
| Daily Count | Habits done today | Daily tracking |
| Category Stats | Performance by category | Focus areas |
| Weekly Progress | 7-day trend | Short-term patterns |
| Monthly Progress | 30-day trend | Long-term patterns |

## ✨ Unique Features

1. **No Framework Dependencies**: Pure JavaScript, HTML, CSS
2. **Responsive Design**: Works on all devices
3. **Fast Load Times**: Minimal JavaScript
4. **Clean Architecture**: Separated concerns
5. **Extensible**: Easy to add features
6. **Production Ready**: Error handling, validation
7. **Well Documented**: Multiple doc files
8. **Demo Data**: Seed script with sample habits

## 🔧 Development Notes

### Adding a Feature
1. Add API endpoint in backend
2. Add UI in frontend
3. Call API from JavaScript
4. Style with CSS
5. Test end-to-end

### Extending Database
1. Create Mongoose schema
2. Add controller methods
3. Create API routes
4. Update frontend to call it

### Customization
- Color scheme in CSS variables
- Habit categories in model
- JWT expiration in .env
- API base URL in api.js

## 📚 Documentation Files

| File | Content |
|------|---------|
| README.md | Full project documentation |
| FEATURES.md | Feature descriptions |
| FRONTEND.md | Frontend architecture |
| ARCHITECTURE.md | System design |
| QUICKSTART.md | Getting started guide |

## 🎓 Learning Resources

This project teaches:
- Full-stack development
- REST API design
- Database modeling
- Authentication/Authorization
- Frontend JavaScript
- CSS styling
- Responsive design
- Error handling
- Data validation

## 🚀 Deployment Ready

### Frontend
- Served as static files
- No build process needed
- Works with any server

### Backend
- Can deploy to Heroku, AWS, Digital Ocean
- Environment variables configurable
- MongoDB Atlas compatible
- Ready for production

## 📞 Support Resources

- Check browser console (F12) for frontend errors
- Check server logs for backend errors
- Verify MongoDB is running
- Read documentation files
- Check environment configuration

---

**This is a complete, production-ready application!**
**Start tracking your habits today! 🎯**
