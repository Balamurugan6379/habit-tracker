# Frontend Architecture - Daily Habit Tracker

## 🎨 Frontend Overview

The frontend is a single-page application (SPA) built with vanilla JavaScript, HTML, and CSS. It provides an interactive interface for users to manage their daily habits and track progress.

## 📁 Frontend Structure

```
public/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Global styles and components
└── js/
    ├── api.js          # API service layer
    ├── auth.js         # Authentication management
    └── app.js          # Main application logic
```

## 🔧 Technology Stack

- **Vanilla JavaScript** - No frameworks, lightweight and fast
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables
- **Fetch API** - For API communications
- **Local Storage** - For token persistence

## 📋 Core Components

### 1. API Service (`js/api.js`)
Handles all communication with the backend:

```javascript
// Authentication
api.login(email, password)
api.register(name, email, password)
api.getMe()

// Habits Management
api.getHabits()
api.createHabit(name, description, frequency, category)
api.updateHabit(id, data)
api.deleteHabit(id)

// Logging
api.logHabit(habitId, completed, notes, date)
api.getLogs()
api.getHabitLogs(habitId)

// Statistics
api.getWeeklyStats()
api.getMonthlyStats()
api.getHabitProgress(habitId, days)
api.getOverviewStats()
```

### 2. Authentication (`js/auth.js`)
Manages user authentication state:

```javascript
auth.login(email, password)          // Login user
auth.register(name, email, password) // Register new user
auth.logout()                        // Logout
auth.getCurrentUser()                // Get current user info
```

### 3. App Logic (`js/app.js`)
Main application controller:

- Page rendering (Login, Register, Dashboard)
- Tab navigation
- Data loading and display
- User interactions
- Form handling

## 🎯 Page Views

### Login Page
- Email and password input
- Link to register page
- Demo credentials displayed
- Error handling

### Register Page
- Name, email, password input
- Link to login page
- Account creation

### Dashboard
Multiple tabs for different features:

1. **Overview Tab**
   - Total habits count
   - Overall completion rate
   - Today's completed habits
   - Category breakdown

2. **Habits Tab**
   - List all habits
   - Create new habit
   - Edit habit (coming soon)
   - Delete habit

3. **Log Habit Tab**
   - List all habits
   - Mark as completed/incomplete
   - Add notes
   - Submit completion log

4. **Progress Tab**
   - Weekly progress for all habits
   - Monthly progress for all habits
   - Completion rates
   - Progress bars

## 🎨 Styling System

### CSS Variables (Theme)
```css
--primary-color: #6366f1
--primary-dark: #4f46e5
--success-color: #10b981
--danger-color: #ef4444
--bg-color: #f9fafb
--text-color: #1f2937
```

### Component Classes
- `.btn` - All buttons
- `.card` - Card containers
- `.form-group` - Form elements
- `.alert` - Alert messages
- `.modal` - Modal dialogs
- `.progress-bar` - Progress indicators
- `.tabs` - Tab navigation

## 🔌 API Integration Flow

```
User Action
    ↓
Event Listener
    ↓
API Call (api.js)
    ↓
Backend API
    ↓
Response Processing
    ↓
UI Update
    ↓
Display Result
```

## 💾 Local Storage

Token is stored in localStorage:
```javascript
localStorage.getItem('token')      // Retrieve token
localStorage.setItem('token', token) // Store token
localStorage.removeItem('token')    // Clear token
```

## 🚀 Key Features

### 1. Responsive Design
- Works on desktop, tablet, and mobile
- Flexible grid layouts
- Adaptive components

### 2. Error Handling
- API errors are caught and displayed
- User-friendly error messages
- Automatic alert dismissal

### 3. User Experience
- Loading states
- Confirmation dialogs
- Form validation
- Accessible color scheme

### 4. Performance
- Minimal dependencies
- Efficient DOM manipulation
- CSS transitions
- Optimized requests

## 📱 User Workflow

1. **Login/Register**
   - User enters credentials
   - Token is stored locally
   - User is redirected to dashboard

2. **View Overview**
   - Statistics loaded
   - Category breakdown displayed
   - Completion rates shown

3. **Manage Habits**
   - View all habits
   - Create new habit (modal dialog)
   - Delete habits with confirmation

4. **Log Progress**
   - Check completion checkbox
   - Add optional notes
   - Submit log entry

5. **Track Progress**
   - View weekly stats
   - View monthly stats
   - See completion rates
   - Track streaks and improvements

## 🔐 Security

- JWT tokens stored securely in localStorage
- Authorization header on all protected requests
- Token refresh on 401 response (can be enhanced)
- Password field masking

## 🛠️ Development Notes

### Adding New Features
1. Add API method in `api.js`
2. Create UI elements in `app.js`
3. Add styling in `styles.css`
4. Handle events and data flow

### Extending Components
- Duplicate component class patterns
- Follow CSS naming conventions
- Use existing utility classes
- Test on multiple devices

### Debugging
- Check browser console for errors
- Verify API endpoint URLs
- Check localStorage for token
- Use network tab for API calls

## 📈 Future Enhancements

- [ ] Dark mode theme
- [ ] Habit editing
- [ ] Data export (CSV/PDF)
- [ ] Reminders and notifications
- [ ] Social sharing
- [ ] Habit suggestions
- [ ] Advanced analytics
- [ ] Mobile app version
- [ ] Offline mode with sync
- [ ] Settings page

## 🎓 Learning Resources

- JavaScript: MDN Web Docs
- Fetch API: developer.mozilla.org
- CSS Grid: css-tricks.com
- Web Accessibility: w3.org/WAI

---

**Note**: This frontend is self-contained and works entirely on the frontend side, making API calls to the backend. No build process or bundler is required.
