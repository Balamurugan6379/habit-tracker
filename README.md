# Daily Habit Tracker API

A REST API for tracking daily habits with user authentication using Node.js, Express, MongoDB, and JWT.

## Features

- User authentication (register/login) with JWT
- Create, read, update, and delete habits
- Log habit completions
- Track habit completion history
- User-specific habit management

## Tech Stack

- **Backend**: Node.js + Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing
- **Validation**: express-validator

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory with the following variables:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/daily-habit-tracker
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

3. Make sure MongoDB is running locally or update `MONGODB_URI` with your MongoDB Atlas connection string.

4. (Optional) Seed the database with example habits and a demo user:
```bash
npm run seed
```
This creates a demo user (email: demo@example.com, password: demo123456) with 8 pre-populated habits including Exercise, Study, Meditation, Reading, etc.

**Note:** Make sure MongoDB is running before executing the seed command.

## Running the Server

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires JWT)

### Habits
- `GET /api/habits` - Get all user habits (requires JWT)
- `GET /api/habits/:id` - Get specific habit (requires JWT)
- `POST /api/habits` - Create new habit (requires JWT)
- `PUT /api/habits/:id` - Update habit (requires JWT)
- `DELETE /api/habits/:id` - Delete habit (requires JWT)

### Habit Logs
- `POST /api/logs` - Log habit completion (requires JWT)
- `GET /api/logs` - Get all logs (requires JWT)
- `GET /api/logs/habit/:habitId` - Get logs for specific habit (requires JWT)
- `PUT /api/logs/:id` - Update log (requires JWT)
- `DELETE /api/logs/:id` - Delete log (requires JWT)

### Progress & Statistics
- `GET /api/stats/overview` - Get overall user statistics (requires JWT)
- `GET /api/stats/weekly` - Get weekly progress for all habits (requires JWT)
- `GET /api/stats/monthly` - Get monthly progress for all habits (requires JWT)
- `GET /api/stats/habit/:habitId?days=30` - Get progress for a specific habit with customizable time period (requires JWT)

## Example Requests

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create Habit
```bash
curl -X POST http://localhost:5000/api/habits \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Morning Exercise",
    "description": "30 minutes of cardio",
    "frequency": "daily",
    "category": "fitness"
  }'
```

### Log Habit Completion
```bash
curl -X POST http://localhost:5000/api/logs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "habitId": "HABIT_ID",
    "completed": true,
    "notes": "Felt great!"
  }'
```

### Get Weekly Progress
```bash
curl -X GET http://localhost:5000/api/stats/weekly \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Get Monthly Progress
```bash
curl -X GET http://localhost:5000/api/stats/monthly \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Get Habit-Specific Progress (Last 60 Days)
```bash
curl -X GET "http://localhost:5000/api/stats/habit/HABIT_ID?days=60" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Get Overall Statistics
```bash
curl -X GET http://localhost:5000/api/stats/overview \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Project Structure

```
daily-habit-tracker/
├── config/
│   └── db.js                 # Database connection
├── controllers/
│   ├── authController.js     # Authentication logic
│   ├── habitController.js    # Habit CRUD operations
│   ├── logController.js      # Habit log operations
│   └── statsController.js    # Progress & statistics logic
├── middleware/
│   └── auth.js               # JWT authentication middleware
├── models/
│   ├── User.js               # User schema
│   ├── Habit.js              # Habit schema
│   └── HabitLog.js           # Habit log schema
├── routes/
│   ├── auth.js               # Authentication routes
│   ├── habits.js             # Habit routes
│   ├── logs.js               # Log routes
│   └── stats.js              # Statistics routes
├── scripts/
│   └── seedDatabase.js       # Database seeding script with example habits
├── .env                       # Environment variables
├── .gitignore                # Git ignore rules
├── package.json              # Project dependencies
└── server.js                 # Main server file
```

## Environment Variables

- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT signing
- `JWT_EXPIRE` - JWT expiration time
- `NODE_ENV` - Environment (development/production)

## Notes

- All authenticated endpoints require a JWT token in the Authorization header: `Authorization: Bearer YOUR_TOKEN`
- Passwords are hashed using bcryptjs before storage
- Each user can only access their own habits and logs
- MongoDB must be running and accessible via the connection string in `.env`
