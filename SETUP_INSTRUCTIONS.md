# Staccio Server - Setup Instructions

## Quick Start

### 1. Install Dependencies
```bash
cd /sessions/vibrant-busy-volta/mnt/Documents/staccio-project-1/server
npm install
```

### 2. Setup Database
```bash
npm run db:migrate
```

### 3. Seed Demo Data
```bash
npx prisma db seed
```

This creates:
- Demo user: `demo@staccio.app` / `password123`
- 2 sample projects with 8 tasks showing various statuses and priorities

### 4. Start Development Server
```bash
npm run dev
```

Server will be running on `http://localhost:3001`

## API Base URL
All API requests should be made to: `http://localhost:3001/api`

## Testing the API

### 1. Register a new user
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "name": "Test User",
    "password": "password123"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```
Copy the returned `token` for the next requests.

### 3. Get Current User
```bash
curl -X GET http://localhost:3001/api/auth/me \
  -H "Authorization: Bearer {YOUR_TOKEN}"
```

### 4. Create a Project
```bash
curl -X POST http://localhost:3001/api/projects \
  -H "Authorization: Bearer {YOUR_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Project",
    "description": "Project description"
  }'
```

### 5. Create a Task
```bash
curl -X POST http://localhost:3001/api/tasks \
  -H "Authorization: Bearer {YOUR_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Task",
    "description": "Task description",
    "status": "todo",
    "priority": "medium",
    "projectId": 1
  }'
```

## Environment Variables

The `.env` file is already configured with:
- `DATABASE_URL="file:./dev.db"` - SQLite database
- `JWT_SECRET="staccio-secret-key-change-in-production"` - JWT signing key
- `PORT=3001` - Server port

**Important for Production**: Change `JWT_SECRET` to a strong, random string before deploying.

## Production Build

```bash
npm run build
npm start
```

This will compile TypeScript to JavaScript and run the compiled version.

## File Structure

```
server/
├── src/
│   ├── controllers/
│   │   ├── authController.ts        (71 lines)
│   │   ├── projectController.ts     (134 lines)
│   │   └── taskController.ts        (155 lines)
│   ├── middleware/
│   │   └── auth.ts                  (27 lines)
│   ├── routes/
│   │   ├── auth.ts                  (9 lines)
│   │   ├── projects.ts              (14 lines)
│   │   └── tasks.ts                 (14 lines)
│   ├── lib/
│   │   └── prisma.ts                (13 lines)
│   ├── index.ts                     (26 lines)
│   └── seed.ts                      (75 lines)
├── prisma/
│   └── schema.prisma                (53 lines)
├── .env                             (3 lines)
├── .gitignore                       (15 lines)
├── package.json                     (34 lines)
├── tsconfig.json                    (16 lines)
├── README.md                        (Complete API documentation)
└── SETUP_INSTRUCTIONS.md            (This file)
```

## Database Diagrams

### User Model
```
User
├── id: Int (PK)
├── email: String (UNIQUE)
├── name: String
├── password: String (hashed)
├── createdAt: DateTime
└── projects: Project[] (one-to-many)
```

### Project Model
```
Project
├── id: Int (PK)
├── title: String
├── description: String (optional)
├── createdAt: DateTime
├── updatedAt: DateTime
├── userId: Int (FK → User)
├── user: User (many-to-one)
└── tasks: Task[] (one-to-many)
```

### Task Model
```
Task
├── id: Int (PK)
├── title: String
├── description: String (optional)
├── status: String (todo | in_progress | done)
├── priority: String (low | medium | high)
├── dueDate: DateTime (optional)
├── createdAt: DateTime
├── updatedAt: DateTime
├── projectId: Int (FK → Project)
└── project: Project (many-to-one)
```

## API Summary

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)

### Project Endpoints (all require auth)
- `GET /api/projects` - List all projects
- `GET /api/projects/:id` - Get specific project
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Task Endpoints (all require auth)
- `GET /api/tasks/project/:projectId` - Get tasks in project
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## Features Implemented

✅ User Registration with validation
✅ User Login with JWT tokens
✅ Password hashing with bcryptjs
✅ JWT token authentication middleware
✅ Complete CRUD for Projects
✅ Complete CRUD for Tasks
✅ Resource ownership verification
✅ Input validation with Zod
✅ Proper HTTP status codes
✅ Comprehensive error handling
✅ SQLite with Prisma ORM
✅ TypeScript type safety
✅ CORS configuration
✅ Database seeding with demo data
✅ Production-ready code structure

## Development Helpers

### View Database with Prisma Studio
```bash
npm run db:studio
```
Opens a visual database browser at http://localhost:5555

### Run Migrations
```bash
npm run db:migrate
```

### Watch TypeScript Compilation
```bash
npm run build -- --watch
```

## Troubleshooting

### Port already in use
Change PORT in `.env` or use:
```bash
PORT=3002 npm run dev
```

### Database locked error
Delete `dev.db` and re-run:
```bash
npm run db:migrate
npx prisma db seed
```

### Module not found errors
Make sure dependencies are installed:
```bash
npm install
```

### TypeScript compilation errors
Check that your Node.js and npm versions are compatible:
```bash
node --version  # Should be 18+
npm --version   # Should be 9+
```

## Security Notes

1. All passwords are hashed with bcryptjs (12 salt rounds)
2. JWT tokens expire after 7 days
3. CORS is restricted to localhost:5173
4. All inputs are validated with Zod schemas
5. Database queries use Prisma parameterized queries (no SQL injection)
6. User resource access is verified (no horizontal privilege escalation)
7. Sensitive data (passwords, tokens) are never returned in responses

## Next Steps

1. Configure the frontend to connect to `http://localhost:3001/api`
2. Use the authentication endpoints to get JWT tokens
3. Include JWT tokens in Authorization header for protected routes
4. Refer to README.md for detailed API documentation
