# Team Task Manager

A full-stack web app where users can create projects, assign tasks and track progress with role-based access (Admin/Member).

## Live URL
https://frontend-production-4f9b.up.railway.app

## GitHub Repo
https://github.com/illmatic-dotenv/team-task-manager

## Tech Stack
- Frontend: React.js
- Backend: Node.js + Express
- Database: PostgreSQL
- Deployment: Railway

## Features
- User authentication (Signup/Login) with JWT
- Role-based access (Admin and Member)
- Create and manage projects
- Create tasks with due dates
- Update task status (Todo, In Progress, Done)
- REST API with proper validations

## How to Run Locally

### Backend
cd backend
npm install
node index.js

### Frontend
cd frontend
npm install
npm start

## API Endpoints

### Auth
POST /api/auth/signup - Register a new user
POST /api/auth/login  - Login and get token

### Projects
GET  /api/projects    - Get all projects
POST /api/projects    - Create a project

### Tasks
GET   /api/tasks/:projectId      - Get tasks for a project
POST  /api/tasks                 - Create a task
PATCH /api/tasks/:id/status      - Update task status