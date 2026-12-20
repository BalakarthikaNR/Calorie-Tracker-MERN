# Calorie Tracker – MERN Stack Application

A full-stack calorie tracking application that allows users to record food intake, track physical activities, and calculate calorie summaries.

## Features

- Add food entries with name, calories, and quantity.
- View saved food entries.
- Delete food entries.
- Record physical activities with duration and calories burned.
- View and delete activity entries.
- Calculate total calories consumed, burned, and net calories.
- Store records persistently using MongoDB.
- Responsive dashboard interface.

## Tech Stack

**Frontend**
- React.js
- Vite
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB

## Project Structure

```text
Calorie-Tracker-MERN/
├── backend/
│   ├── models/
│   │   ├── Food.js
│   │   └── Activity.js
│   ├── routes/
│   │   ├── foodRoutes.js
│   │   └── activityRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   ├── package.json
│   └── package-lock.json
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Community Server
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Calorie-Tracker-MERN
```

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/calorie_tracker
```

Start the backend server:

```bash
npm run dev
```

The backend API runs at:

`http://localhost:5000`

### 3. Set Up the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the application in your browser:

`http://localhost:5173`

Make sure MongoDB is running before starting the backend.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/foods` | Add a food entry |
| GET | `/api/foods` | Retrieve food entries |
| DELETE | `/api/foods/:id` | Delete a food entry |
| POST | `/api/activities` | Add an activity |
| GET | `/api/activities` | Retrieve activities |
| DELETE | `/api/activities/:id` | Delete an activity |

## Calorie Calculation

The application calculates net calories using:

**Net Calories = Total Calories Consumed - Total Calories Burned**

The current dashboard calculates totals across all stored entries.

## Application Screenshots

### Calorie Tracker Dashboard

![Calorie Tracker Dashboard](screenshots/dashboard.png)

## Future Improvements

- Date-wise calorie tracking
- User authentication
- Edit existing food and activity entries
- Charts and visual analytics
- Daily calorie goals

## Author

**Balakarthika N R**

B.Tech – Information Technology