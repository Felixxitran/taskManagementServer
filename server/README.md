# FELIX Server - Task Management API

FELIX is a full-stack task management app built entirely in TypeScript. The frontend uses React 18 with Vite for fast development, React Router for navigation, and Tailwind CSS for styling. The backend runs on Express.js with Prisma ORM connected to a SQLite database, using JWT for authentication and Zod for input validation. Users can sign up, create projects, and manage tasks across a Kanban board with To Do, In Progress, and Done columns. Vite's dev proxy bridges the frontend and backend, keeping everything seamless during development. It's a clean, modern stack that requires zero external database setup.

## Features

- User authentication with JWT tokens
- User registration and login with password hashing
- Complete CRUD operations for projects
- Complete CRUD operations for tasks
- Project and task ownership verification
- Input validation with Zod
- SQLite database with Prisma ORM
- TypeScript for type safety
- CORS enabled for localhost:5173
- Comprehensive error handling

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js 4.21.1
- **Language**: TypeScript 5.6.3
- **Database**: SQLite with Prisma ORM 5.22.0
- **Authentication**: JWT (jsonwebtoken 9.0.2) + bcryptjs 2.4.3
- **Validation**: Zod 3.23.8
- **Development**: tsx, tsc

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up the database:
```bash
npm run db:migrate
```

3. Seed the database with demo data:
```bash
npx prisma db seed
```

## Running the Server

### Development Mode
```bash
npm run dev
```
The server will run on `http://localhost:3001` and watch for file changes.

### Production Build
```bash
npm run build
npm start
```

### Database Management
```bash
# Open Prisma Studio (visual database manager)
npm run db:studio

# Run migrations
npm run db:migrate
```

## API Endpoints

### Authentication Routes (`/api/auth`)

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "name": "John Doe",
  "password": "securepassword"
}
```

Response (201):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2024-01-01T12:00:00.000Z"
  }
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword"
}
```

Response (200):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2024-01-01T12:00:00.000Z"
  }
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer {token}
```

Response (200):
```json
{
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2024-01-01T12:00:00.000Z"
  }
}
```

### Project Routes (`/api/projects`)

All project endpoints require authentication with a valid JWT token in the Authorization header.

#### Get All Projects
```http
GET /api/projects
Authorization: Bearer {token}
```

Response (200):
```json
{
  "projects": [
    {
      "id": 1,
      "title": "Website Redesign",
      "description": "Complete redesign of the company website",
      "createdAt": "2024-01-01T12:00:00.000Z",
      "updatedAt": "2024-01-01T12:00:00.000Z",
      "userId": 1,
      "_count": {
        "tasks": 4
      }
    }
  ]
}
```

#### Get Single Project
```http
GET /api/projects/{id}
Authorization: Bearer {token}
```

Response (200):
```json
{
  "project": {
    "id": 1,
    "title": "Website Redesign",
    "description": "Complete redesign of the company website",
    "createdAt": "2024-01-01T12:00:00.000Z",
    "updatedAt": "2024-01-01T12:00:00.000Z",
    "userId": 1,
    "tasks": [
      {
        "id": 1,
        "title": "Design homepage",
        "description": "Create high-fidelity mockups",
        "status": "done",
        "priority": "high",
        "dueDate": "2024-01-02T00:00:00.000Z",
        "createdAt": "2024-01-01T12:00:00.000Z",
        "updatedAt": "2024-01-01T12:00:00.000Z",
        "projectId": 1
      }
    ]
  }
}
```

#### Create Project
```http
POST /api/projects
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "New Project",
  "description": "Optional description"
}
```

Response (201):
```json
{
  "project": {
    "id": 2,
    "title": "New Project",
    "description": "Optional description",
    "createdAt": "2024-01-01T12:00:00.000Z",
    "updatedAt": "2024-01-01T12:00:00.000Z",
    "userId": 1,
    "_count": {
      "tasks": 0
    }
  }
}
```

#### Update Project
```http
PUT /api/projects/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description"
}
```

Response (200):
```json
{
  "project": {
    "id": 1,
    "title": "Updated Title",
    "description": "Updated description",
    "createdAt": "2024-01-01T12:00:00.000Z",
    "updatedAt": "2024-01-01T13:00:00.000Z",
    "userId": 1,
    "_count": {
      "tasks": 4
    }
  }
}
```

#### Delete Project
```http
DELETE /api/projects/{id}
Authorization: Bearer {token}
```

Response (200):
```json
{
  "message": "Project deleted successfully"
}
```

### Task Routes (`/api/tasks`)

All task endpoints require authentication with a valid JWT token in the Authorization header.

#### Get Tasks by Project
```http
GET /api/tasks/project/{projectId}
Authorization: Bearer {token}
```

Response (200):
```json
{
  "tasks": [
    {
      "id": 1,
      "title": "Design homepage",
      "description": "Create high-fidelity mockups",
      "status": "done",
      "priority": "high",
      "dueDate": "2024-01-02T00:00:00.000Z",
      "createdAt": "2024-01-01T12:00:00.000Z",
      "updatedAt": "2024-01-01T12:00:00.000Z",
      "projectId": 1
    }
  ]
}
```

#### Create Task
```http
POST /api/tasks
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Task Title",
  "description": "Optional description",
  "status": "todo",
  "priority": "medium",
  "dueDate": "2024-01-05T00:00:00.000Z",
  "projectId": 1
}
```

Status options: "todo", "in_progress", "done" (default: "todo")
Priority options: "low", "medium", "high" (default: "medium")

Response (201):
```json
{
  "task": {
    "id": 5,
    "title": "Task Title",
    "description": "Optional description",
    "status": "todo",
    "priority": "medium",
    "dueDate": "2024-01-05T00:00:00.000Z",
    "createdAt": "2024-01-01T12:00:00.000Z",
    "updatedAt": "2024-01-01T12:00:00.000Z",
    "projectId": 1
  }
}
```

#### Update Task
```http
PUT /api/tasks/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Updated Title",
  "status": "in_progress",
  "priority": "high",
  "dueDate": "2024-01-05T00:00:00.000Z"
}
```

Response (200):
```json
{
  "task": {
    "id": 5,
    "title": "Updated Title",
    "description": "Optional description",
    "status": "in_progress",
    "priority": "high",
    "dueDate": "2024-01-05T00:00:00.000Z",
    "createdAt": "2024-01-01T12:00:00.000Z",
    "updatedAt": "2024-01-01T13:00:00.000Z",
    "projectId": 1
  }
}
```

#### Delete Task
```http
DELETE /api/tasks/{id}
Authorization: Bearer {token}
```

Response (200):
```json
{
  "message": "Task deleted successfully"
}
```

## Environment Variables

Create a `.env` file in the server directory:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="staccio-secret-key-change-in-production"
PORT=3001
```

**Important**: Change `JWT_SECRET` to a strong, random string in production.

## Database Schema

### User
- `id` (Int, Primary Key, Auto-increment)
- `email` (String, Unique)
- `name` (String)
- `password` (String, hashed with bcryptjs)
- `createdAt` (DateTime, Default: now)
- Relations: `projects` (one-to-many)

### Project
- `id` (Int, Primary Key, Auto-increment)
- `title` (String)
- `description` (String, Optional)
- `createdAt` (DateTime, Default: now)
- `updatedAt` (DateTime, Auto-update)
- `userId` (Int, Foreign Key → User)
- Relations: `user` (many-to-one), `tasks` (one-to-many)

### Task
- `id` (Int, Primary Key, Auto-increment)
- `title` (String)
- `description` (String, Optional)
- `status` (String, Default: "todo", Enum: "todo", "in_progress", "done")
- `priority` (String, Default: "medium", Enum: "low", "medium", "high")
- `dueDate` (DateTime, Optional)
- `createdAt` (DateTime, Default: now)
- `updatedAt` (DateTime, Auto-update)
- `projectId` (Int, Foreign Key → Project)
- Relations: `project` (many-to-one)

## Error Handling

The API returns appropriate HTTP status codes:

- **200**: Successful GET, PUT operation
- **201**: Successful resource creation (POST)
- **400**: Bad Request (validation error, invalid input)
- **401**: Unauthorized (missing or invalid token)
- **403**: Forbidden (attempting to access another user's resource)
- **404**: Not Found (resource doesn't exist)
- **500**: Internal Server Error

Error response format:
```json
{
  "error": "Error message describing what went wrong"
}
```

## Demo User

After running `npm run db:seed`, you can log in with:
- **Email**: demo@staccio.app
- **Password**: password123

This creates a demo user with 2 projects and 8 tasks showing various statuses and priorities.

## Project Structure

```
server/
├── src/
│   ├── controllers/
│   │   ├── authController.ts       # Authentication logic
│   │   ├── projectController.ts    # Project CRUD operations
│   │   └── taskController.ts       # Task CRUD operations
│   ├── middleware/
│   │   └── auth.ts                 # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.ts                 # Auth endpoints
│   │   ├── projects.ts             # Project endpoints
│   │   └── tasks.ts                # Task endpoints
│   ├── lib/
│   │   └── prisma.ts               # Prisma client singleton
│   ├── index.ts                    # Express app setup
│   └── seed.ts                     # Database seeding script
├── prisma/
│   └── schema.prisma               # Database schema
├── dist/                           # Compiled JavaScript (generated)
├── .env                            # Environment variables
├── package.json
├── tsconfig.json
└── README.md
```

## Security Considerations

1. **Password Security**: Passwords are hashed using bcryptjs with a salt of 12 rounds
2. **JWT Tokens**: Expire after 7 days
3. **CORS**: Only allows requests from `http://localhost:5173`
4. **Input Validation**: All inputs are validated using Zod
5. **Ownership Verification**: All operations verify that the user owns the resource
6. **Environment Variables**: Sensitive data is stored in `.env`

## Development Tips

- Use `npm run dev` for development with hot reload
- Use `npm run db:studio` to visually inspect and modify the database
- All controllers use async/await with proper error handling
- TypeScript ensures type safety throughout the application
- Prisma Client uses singleton pattern to avoid connection issues

## License

MIT
