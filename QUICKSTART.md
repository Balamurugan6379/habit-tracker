# Quick Start Guide - Daily Habit Tracker

## 📦 What You Have

A complete habit tracking application with:
- **Frontend** - User-friendly web interface
- **Backend** - Node.js/Express API
- **Database** - MongoDB for data storage

## ⚡ Quick Setup (5 minutes)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start MongoDB
**Option A: Local MongoDB**
```bash
# Make sure MongoDB is running
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Create account at mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

### Step 3: Configure Environment
Edit `.env` file (already created):
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/daily-habit-tracker
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
```

### Step 4: Seed Sample Data (Optional)
```bash
npm run seed
```
Creates demo account: `demo@example.com` / `demo123456`

### Step 5: Start Server
```bash
npm run dev
```

### Step 6: Open in Browser
```
http://localhost:5000
```

---

## 🔐 Login Options

### Option 1: Demo Account
```
Email: demo@example.com
Password: demo123456
```
(Only available after running `npm run seed`)

### Option 2: Create New Account
1. Click "Register here" link
2. Fill in name, email, password
3. Click Register
4. You're logged in!

---

## 📱 What You Can Do

### 1. Manage Habits
- **Create**: Add new daily habits
- **View**: See all your habits
- **Delete**: Remove habits you no longer need

Example habits to try:
- Exercise (fitness)
- Study (learning)
- Meditation (health)
- Read (learning)

### 2. Log Progress
- **Daily**: Mark habits as completed
- **Notes**: Add context about each completion
- **Track**: See your daily progress

### 3. View Statistics
- **Today**: How many habits completed today?
- **Weekly**: 7-day completion rates
- **Monthly**: 30-day trends
- **Categories**: Breakdown by habit type

### 4. Monitor Streaks
- Current streak (consecutive completions)
- Longest streak (personal best)
- Completion percentage

---

## 🗂️ File Structure

```
daily-habit-tracker/
├── public/                    # Frontend files
│   ├── index.html            # Main page
│   ├── css/styles.css        # All styling
│   └── js/
│       ├── api.js            # API calls
│       ├── auth.js           # Authentication
│       └── app.js            # Main logic
│
├── config/
│   └── db.js                 # Database connection
│
├── controllers/
│   ├── authController.js     # Login/Register logic
│   ├── habitController.js    # Habit CRUD
│   ├── logController.js      # Logging logic
│   └── statsController.js    # Statistics
│
├── middleware/
│   └── auth.js               # JWT verification
│
├── models/
│   ├── User.js               # User schema
│   ├── Habit.js              # Habit schema
│   └── HabitLog.js           # Log schema
│
├── routes/
│   ├── auth.js               # Auth routes
│   ├── habits.js             # Habit routes
│   ├── logs.js               # Log routes
│   └── stats.js              # Stats routes
│
├── scripts/
│   └── seedDatabase.js       # Demo data script
│
├── .env                       # Configuration
├── .gitignore                # Git ignore
├── package.json              # Dependencies
├── server.js                 # Server entry point
├── README.md                 # Full documentation
├── FEATURES.md               # Feature descriptions
├── FRONTEND.md               # Frontend guide
└── ARCHITECTURE.md           # System design
```

---

## 🎯 Common Tasks

### Create a Habit
1. Click "Habits" tab
2. Click "+ Add New Habit"
3. Fill in habit details:
   - Name (required)
   - Description
   - Category
   - Frequency
4. Click "Add Habit"

### Log a Completion
1. Click "Log Habit" tab
2. For each habit, check "Mark as completed today"
3. Optionally add notes
4. Click "Log Habit"

### View Weekly Progress
1. Click "Progress" tab
2. Scroll to "Weekly Progress" section
3. See completion % for each habit
4. Green bar shows progress

### View Overall Stats
1. Click "Overview" tab
2. See your total habits
3. See overall completion rate
4. See category breakdown

---

## 🆘 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Start MongoDB first
```bash
# Linux/Mac:
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env
```

### Port Already in Use
```
Error: listen EADDRINUSE :::5000
```
**Solution**: Change port in `.env`
```
PORT=5001
```

### Cannot Login After Registration
1. Check that `.env` has correct MongoDB URI
2. Verify MongoDB is running
3. Check browser console for errors (F12)

### Seed Script Fails
Make sure:
1. MongoDB is running
2. `.env` file is correctly configured
3. Run from project root directory: `npm run seed`

---

## 📞 API Endpoints Reference

### Quick Test with curl

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@example.com","password":"demo123456"}'
```

**Get Habits:**
```bash
curl -X GET http://localhost:5000/api/habits \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Create Habit:**
```bash
curl -X POST http://localhost:5000/api/habits \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name":"Morning Walk",
    "description":"30 min walk",
    "category":"fitness",
    "frequency":"daily"
  }'
```

**Get Weekly Stats:**
```bash
curl -X GET http://localhost:5000/api/stats/weekly \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 🎓 Learning Path

1. **Start Here**: Create an account and explore the UI
2. **Add Habits**: Create 3-5 habits from different categories
3. **Log Daily**: Mark habits as completed for a few days
4. **Check Progress**: View weekly/monthly statistics
5. **Read Docs**: Explore README.md, FEATURES.md, ARCHITECTURE.md
6. **Dive Deeper**: Check the API endpoints in README.md

---

## ✨ Features Overview

| Feature | Status | Location |
|---------|--------|----------|
| User Registration | ✅ Complete | Auth Tab |
| User Login | ✅ Complete | Auth Tab |
| Create Habits | ✅ Complete | Habits Tab |
| Delete Habits | ✅ Complete | Habits Tab |
| Edit Habits | 🔜 Coming Soon | Habits Tab |
| Log Completions | ✅ Complete | Log Tab |
| Weekly Progress | ✅ Complete | Progress Tab |
| Monthly Progress | ✅ Complete | Progress Tab |
| Streaks | ✅ Complete | Progress Tab |
| Overall Stats | ✅ Complete | Overview Tab |
| Category Breakdown | ✅ Complete | Overview Tab |

---

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| **README.md** | Full API documentation |
| **FEATURES.md** | Feature descriptions |
| **FRONTEND.md** | Frontend architecture |
| **ARCHITECTURE.md** | System design |
| **QUICKSTART.md** | This file! |

---

## 🚀 Development Commands

```bash
# Start development server (with auto-reload)
npm run dev

# Start production server
npm start

# Seed database with demo data
npm run seed
```

---

## 🔒 Security Notes

- Passwords are hashed with bcryptjs
- JWT tokens expire after 7 days
- Change JWT_SECRET in production
- Never commit .env to git
- Use HTTPS in production

---

## 💡 Pro Tips

1. **Mobile Friendly**: Open on phone/tablet - fully responsive
2. **Dark Theme**: System respects OS dark mode preference
3. **Demo Account**: Use demo account to explore without creating new account
4. **Streaks**: Try to maintain daily streaks - very motivating!
5. **Categories**: Use categories to track different life areas

---

## 🎯 Next Steps

### After Setup:
1. ✅ Create 5-10 habits
2. ✅ Log habits daily for a week
3. ✅ Review weekly progress
4. ✅ Analyze what's working
5. ✅ Adjust habits as needed

### For Development:
1. Read ARCHITECTURE.md
2. Explore API endpoints
3. Understand data models
4. Try API with curl or Postman
5. Modify and extend features

### For Production:
1. Change JWT_SECRET
2. Use MongoDB Atlas
3. Deploy to Heroku/AWS/Digital Ocean
4. Use environment variables
5. Set NODE_ENV=production
6. Enable HTTPS

---

## 📧 Support

Having issues? Check:
1. **Browser Console** (F12) for errors
2. **Server Logs** in terminal for backend issues
3. **MongoDB Connection** - is it running?
4. **Port Conflicts** - is port 5000 available?
5. **Documentation** - README.md has full API reference

---

**You're all set! Start tracking your daily habits now! 🎯**
