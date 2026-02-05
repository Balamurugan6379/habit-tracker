# API Reference - Daily Habit Tracker

## 📡 Complete API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Authentication Header (for protected endpoints)
```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 🔐 Authentication Endpoints

### Register New User
```
POST /auth/register
Content-Type: application/json

Request Body:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response (201):
{
  "success": true,
  "token": "eyJhbGc...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Login User
```
POST /auth/login
Content-Type: application/json

Request Body:
{
  "email": "john@example.com",
  "password": "password123"
}

Response (200):
{
  "success": true,
  "token": "eyJhbGc...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Get Current User
```
GET /auth/me
Authorization: Bearer YOUR_TOKEN

Response (200):
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-30T10:00:00.000Z"
  }
}
```

---

## 📋 Habit Endpoints

### Get All Habits
```
GET /habits
Authorization: Bearer YOUR_TOKEN

Response (200):
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "userId": "507f1f77bcf86cd799439011",
      "name": "Exercise",
      "description": "30 minutes cardio",
      "category": "fitness",
      "frequency": "daily",
      "isActive": true,
      "createdAt": "2024-01-30T10:00:00.000Z",
      "updatedAt": "2024-01-30T10:00:00.000Z"
    },
    ...
  ]
}
```

### Get Single Habit
```
GET /habits/:habitId
Authorization: Bearer YOUR_TOKEN

Response (200):
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "userId": "507f1f77bcf86cd799439011",
    "name": "Exercise",
    "description": "30 minutes cardio",
    "category": "fitness",
    "frequency": "daily",
    "isActive": true,
    "createdAt": "2024-01-30T10:00:00.000Z",
    "updatedAt": "2024-01-30T10:00:00.000Z"
  }
}
```

### Create New Habit
```
POST /habits
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

Request Body:
{
  "name": "Morning Walk",
  "description": "20 minute walk around the park",
  "category": "fitness",
  "frequency": "daily"
}

Categories: health, fitness, learning, productivity, other
Frequencies: daily, weekly, monthly

Response (201):
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "userId": "507f1f77bcf86cd799439011",
    "name": "Morning Walk",
    "description": "20 minute walk around the park",
    "category": "fitness",
    "frequency": "daily",
    "isActive": true,
    "createdAt": "2024-01-30T10:00:00.000Z",
    "updatedAt": "2024-01-30T10:00:00.000Z"
  }
}
```

### Update Habit
```
PUT /habits/:habitId
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

Request Body:
{
  "name": "Morning Walk - Updated",
  "description": "30 minute walk",
  "category": "health",
  "frequency": "daily"
}

Response (200):
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Morning Walk - Updated",
    "description": "30 minute walk",
    ...
  }
}
```

### Delete Habit
```
DELETE /habits/:habitId
Authorization: Bearer YOUR_TOKEN

Response (200):
{
  "success": true,
  "data": {}
}
```

---

## 📝 Habit Log Endpoints

### Log Habit Completion
```
POST /logs
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

Request Body:
{
  "habitId": "507f1f77bcf86cd799439012",
  "completed": true,
  "notes": "Felt great during the walk!",
  "date": "2024-01-30T10:00:00.000Z"
}

Response (201):
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439014",
    "habitId": "507f1f77bcf86cd799439012",
    "userId": "507f1f77bcf86cd799439011",
    "date": "2024-01-30T00:00:00.000Z",
    "completed": true,
    "notes": "Felt great during the walk!",
    "createdAt": "2024-01-30T10:00:00.000Z"
  }
}
```

### Get All Logs
```
GET /logs
Authorization: Bearer YOUR_TOKEN

Response (200):
{
  "success": true,
  "count": 10,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "habitId": {
        "_id": "507f1f77bcf86cd799439012",
        "name": "Exercise",
        ...
      },
      "userId": "507f1f77bcf86cd799439011",
      "date": "2024-01-30T00:00:00.000Z",
      "completed": true,
      "notes": "Great workout!",
      "createdAt": "2024-01-30T10:00:00.000Z"
    },
    ...
  ]
}
```

### Get Logs for Specific Habit
```
GET /logs/habit/:habitId
Authorization: Bearer YOUR_TOKEN

Response (200):
{
  "success": true,
  "count": 7,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "habitId": "507f1f77bcf86cd799439012",
      "userId": "507f1f77bcf86cd799439011",
      "date": "2024-01-30T00:00:00.000Z",
      "completed": true,
      "notes": "Great!",
      "createdAt": "2024-01-30T10:00:00.000Z"
    },
    ...
  ]
}
```

### Update Log Entry
```
PUT /logs/:logId
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

Request Body:
{
  "completed": false,
  "notes": "Couldn't complete today"
}

Response (200):
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439014",
    "completed": false,
    "notes": "Couldn't complete today",
    ...
  }
}
```

### Delete Log Entry
```
DELETE /logs/:logId
Authorization: Bearer YOUR_TOKEN

Response (200):
{
  "success": true,
  "data": {}
}
```

---

## 📊 Statistics Endpoints

### Get Overall Statistics
```
GET /stats/overview
Authorization: Bearer YOUR_TOKEN

Response (200):
{
  "success": true,
  "overview": {
    "totalHabits": 5,
    "totalLogs": 35,
    "completedLogs": 28,
    "overallCompletionRate": "80.00%",
    "todayCompletedHabits": 4,
    "categoryBreakdown": {
      "fitness": {
        "count": 2,
        "completed": 8
      },
      "health": {
        "count": 2,
        "completed": 7
      },
      "learning": {
        "count": 1,
        "completed": 13
      }
    }
  }
}
```

### Get Weekly Progress
```
GET /stats/weekly
Authorization: Bearer YOUR_TOKEN

Response (200):
{
  "success": true,
  "period": "Last 7 days",
  "data": [
    {
      "habitId": "507f1f77bcf86cd799439012",
      "habitName": "Exercise",
      "category": "fitness",
      "completedDays": 5,
      "totalDays": 7,
      "completionRate": "71.43%",
      "logs": [
        {
          "_id": "507f1f77bcf86cd799439014",
          "date": "2024-01-24T00:00:00.000Z",
          "completed": true,
          "notes": "Great!"
        },
        ...
      ]
    },
    ...
  ]
}
```

### Get Monthly Progress
```
GET /stats/monthly
Authorization: Bearer YOUR_TOKEN

Response (200):
{
  "success": true,
  "period": "Last 30 days",
  "data": [
    {
      "habitId": "507f1f77bcf86cd799439012",
      "habitName": "Exercise",
      "category": "fitness",
      "completedDays": 20,
      "totalDays": 30,
      "completionRate": "66.67%",
      "weeklyBreakdown": {
        "2024-01-07": {
          "completed": 5,
          "total": 6
        },
        "2024-01-14": {
          "completed": 5,
          "total": 7
        },
        ...
      },
      "totalLogs": 27
    },
    ...
  ]
}
```

### Get Habit-Specific Progress
```
GET /stats/habit/:habitId?days=30
Authorization: Bearer YOUR_TOKEN

Query Parameters:
- days: Number of days to track (default: 30)

Response (200):
{
  "success": true,
  "habit": {
    "id": "507f1f77bcf86cd799439012",
    "name": "Exercise",
    "category": "fitness"
  },
  "period": "Last 30 days",
  "stats": {
    "completedDays": 20,
    "totalDays": 30,
    "completionRate": "66.67%",
    "currentStreak": 3,
    "longestStreak": 7,
    "totalLogs": 27
  },
  "logs": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "habitId": "507f1f77bcf86cd799439012",
      "date": "2024-01-30T00:00:00.000Z",
      "completed": true,
      "notes": "Morning run!",
      "createdAt": "2024-01-30T10:00:00.000Z"
    },
    ...
  ]
}
```

---

## 🔄 Status Codes

| Code | Meaning | When |
|------|---------|------|
| 200 | Success | GET, PUT successful |
| 201 | Created | POST successful |
| 400 | Bad Request | Invalid input |
| 401 | Unauthorized | Missing/invalid token |
| 403 | Forbidden | No permission |
| 404 | Not Found | Resource not found |
| 500 | Server Error | Backend error |

---

## 🛠️ Testing with curl

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "demo@example.com",
    "password": "demo123456"
  }'
```

### Create Habit
```bash
curl -X POST http://localhost:5000/api/habits \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "Reading",
    "description": "Read 20 pages",
    "category": "learning",
    "frequency": "daily"
  }'
```

### Get Weekly Stats
```bash
curl -X GET http://localhost:5000/api/stats/weekly \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Log Completion
```bash
curl -X POST http://localhost:5000/api/logs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "habitId": "HABIT_ID",
    "completed": true,
    "notes": "Great session!"
  }'
```

---

## 🧪 Postman Collection

You can import these endpoints into Postman for easier testing:

1. Create a new Collection
2. Add a folder "Daily Habit Tracker"
3. Add the endpoints above
4. Use the variables:
   - `{{base_url}}` = http://localhost:5000/api
   - `{{token}}` = Your JWT token

---

## 📝 Error Response Format

All errors follow this format:

```json
{
  "success": false,
  "message": "Error description here"
}
```

### Example: Missing Token
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### Example: Invalid Input
```json
{
  "success": false,
  "message": "Please provide all required fields"
}
```

---

## 🔐 Authentication Flow

1. **Register/Login** to get JWT token
2. **Store token** in localStorage or variable
3. **Include token** in `Authorization: Bearer TOKEN` header
4. **Token expires** after 7 days
5. **User must login again** to get new token

---

## ✨ Tips

- All date fields return ISO 8601 format
- Token is valid for 7 days
- Passwords are hashed with bcryptjs
- User can only access their own data
- All endpoints validate input
- Errors are descriptive and helpful

---

**Use this reference to integrate with your frontend or test with Postman!**
