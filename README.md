# TaskBoard - MERN Stack Task Management App

This is the complete solution for the **Backend Developer (Intern)** assignment at PrimeTrade AI.  
It implements a **scalable RESTful API** with JWT authentication, role-based access (User vs Admin), CRUD operations on Tasks, and a simple React frontend for demonstration.

**Tech Stack**  
- **Backend**: Node.js + Express + MongoDB + JWT + bcrypt + Joi + Swagger  
- **Frontend**: React (Vite) + Tailwind CSS + Axios  
- **Database**: MongoDB  
- **Authentication**: JWT with role-based authorization  
- **API Documentation**: Swagger UI  

## Project Structure
```bash
primetradeAI/
├── backend/
│   ├── src/
│   │   ├── config/          # DB connection
│   │   ├── controllers/     # auth & task logic
│   │   ├── middlewares/     # auth, error handling
│   │   ├── models/          # User & Task schemas
│   │   ├── routes/          # API routes (v1)
│   │   ├── utils/           # validation schemas
│   │   └── swagger.yaml     # OpenAPI spec
│   ├── .env.example
│   ├── app.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Login, Register, Dashboard, TaskForm
│   │   ├── api.js           # Axios instance
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
├
└── .gitignore

```

## Features Implemented

- User registration & login with password hashing (bcrypt) & JWT
- Role-based access: Users manage only their tasks, Admins manage all
- CRUD APIs for Tasks (`/api/v1/tasks`)
- API versioning (`/api/v1/`)
- Input validation (Joi), error handling, proper HTTP status codes
- Secure JWT handling (HttpOnly not used here for simplicity, but token in memory/localStorage with short expiry)
- Swagger API documentation
- Modern dark-themed React frontend with Vite + Tailwind
- Success/error toasts, loading states, edit/delete confirmation UX

## Setup Instructions

### Prerequisites
- Node.js ≥ 18
- MongoDB (local or Atlas)
- Git

### 1. Clone the repository
```bash
git clone https://github.com/vinayrajput21/primetradeAI
cd primetradeAI
```

## backend setup
``` bash
cd backend
npm install
```
## .env 
``` bash
MONGO_URI=mongodb://localhost:27017/taskboard
# or use MongoDB Atlas: mongodb+srv://...
JWT_SECRET=your-very-long-random-secret-here
PORT=5000
```

## Start backend:
``` bash 
npm run dev
# or
npm start
```
```bash
API will run at: http://localhost:5000
Swagger docs: http://localhost:5000/api-docs
```

## frontend setup
``` bash
cd frontend
npm install
```

## Start frontend:
``` bash 
npm run dev
# or
npm start
```
```bash
Frontend runs at: http://localhost:5173
```

## API Endpoints (Summary)

| Method | Endpoint                  | Description                                      | Auth | Role     |
|--------|---------------------------|--------------------------------------------------|------|----------|
| POST   | `/api/v1/auth/register`   | Register new user                                | No   | —        |
| POST   | `/api/v1/auth/login`      | Login & get JWT token                            | No   | —        |
| GET    | `/api/v1/tasks`           | Get tasks (own tasks for user, all for admin)    | JWT  | Any      |
| POST   | `/api/v1/tasks`           | Create a new task                                | JWT  | Any      |
| PUT    | `/api/v1/tasks/:id`       | Update task (only own tasks or any if admin)     | JWT  | Any      |
| DELETE | `/api/v1/tasks/:id`       | Delete task (only own tasks or any if admin)     | JWT  | Any      |

**Full interactive documentation**:  
→ [http://localhost:5000/api-docs](http://localhost:5000/api-docs) (Swagger UI)

You can also import `backend/src/swagger.yaml` into Postman or any OpenAPI-compatible client.