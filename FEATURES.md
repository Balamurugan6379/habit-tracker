# Daily Habit Tracker API - Feature Guide

## 🎯 Features Overview

### 1. Daily Habit Management
- **Create Habits** with name, description, frequency, and category
- **8 Pre-loaded Example Habits:**
  - ✓ Exercise (30 minutes of physical activity)
  - ✓ Study (1 hour learning)
  - ✓ Meditation (10 minutes mindfulness)
  - ✓ Read (20 pages)
  - ✓ Drink Water (8 glasses)
  - ✓ Sleep Early (before 11 PM)
  - ✓ Journaling (reflect on thoughts)
  - ✓ Coding Practice (skill development)

### 2. Mark Habits as Completed
- Log habit completions for specific dates
- Add optional notes for each completion
- Track daily progress with timestamps
- Mark habits as completed or incomplete

### 3. Progress Tracking

#### Weekly Progress
- View 7-day completion rates for all habits
- See which habits you completed each day of the week
- Get completion percentage for the past week
- Compare multiple habits side-by-side

#### Monthly Progress
- Track 30-day completion trends
- Weekly breakdown within the month
- Comprehensive completion statistics
- Identify patterns and improvements

#### Habit-Specific Progress
- Track individual habit progress over customizable time periods
- Calculate current streak (consecutive completions)
- Calculate longest streak (best performance)
- View detailed completion history with dates

#### Overall Statistics
- Total number of habits created
- Overall completion rate across all habits
- Today's completed habits count
- Category-based breakdown and analysis
- Understand which categories you excel at

## 📊 Statistics Available

### Per Habit Statistics
- Completion rate (percentage)
- Current streak (days in a row)
- Longest streak (personal best)
- Total completions
- Detailed daily logs

### Time-Period Statistics
- Weekly progress (7 days)
- Monthly progress (30 days)
- Custom period progress (configurable days)

### Category Breakdown
- Health habits tracking
- Productivity habits tracking
- Fitness habits tracking
- Learning habits tracking
- Custom category tracking

## 🚀 Quick Start

### 1. Setup Database
```bash
# Ensure MongoDB is running
# Then populate with demo data:
npm run seed
```

### 2. Start Server
```bash
npm run dev
```

### 3. Login with Demo Account
```bash
Email: demo@example.com
Password: demo123456
```

### 4. Get Your Token
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "demo@example.com",
    "password": "demo123456"
  }'
```

### 5. View Weekly Progress
```bash
curl -X GET http://localhost:5000/api/stats/weekly \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 📈 Example Workflow

1. **Create Account** → Register with your email
2. **Create/View Habits** → Use pre-loaded habits or create custom ones
3. **Log Daily Progress** → Mark habits as completed each day
4. **View Statistics** → Check weekly/monthly progress
5. **Analyze Trends** → Review streaks and completion rates

## 🔄 Data Flow

```
User Registration/Login
        ↓
Get JWT Token
        ↓
Create or View Habits
        ↓
Log Daily Completions
        ↓
View Progress Statistics
```

## 📝 Habit Categories

- **Health**: Meditation, Sleep Early, Drink Water
- **Fitness**: Exercise
- **Learning**: Study, Read, Coding Practice
- **Productivity**: Journaling, Coding Practice

## 🎯 Progress Metrics

| Metric | Description | Use Case |
|--------|-------------|----------|
| Completion Rate | % of days completed | Overall habit adherence |
| Current Streak | Consecutive days done | Motivation tracker |
| Longest Streak | Best performance ever | Personal record |
| Weekly Summary | 7-day breakdown | Short-term patterns |
| Monthly Summary | 30-day breakdown | Long-term trends |

## 💡 Tips for Success

1. **Log Daily**: Mark habits as completed or incomplete each day
2. **Monitor Streaks**: Try to maintain current streaks
3. **Review Weekly**: Check weekly progress to stay on track
4. **Analyze Monthly**: Review monthly trends for insights
5. **Adjust Goals**: Update habits based on completion rates

## 🔒 Security Features

- JWT Token-based authentication
- Password hashing with bcryptjs
- User-specific data isolation
- Protected routes for all private endpoints

---

For detailed API documentation, see README.md
