# Staccio Server - Quick Reference Guide

## Installation & Startup (3 commands)

```bash
# 1. Install dependencies
npm install

# 2. Setup database
npm run db:migrate

# 3. Start development server (auto-reload)
npm run dev
```

Server runs on `http://localhost:3001`

## File Paths

```
/sessions/vibrant-busy-volta/mnt/Documents/staccio-project-1/server/
├── src/
│   ├── index.ts                    # Main Express app
│   ├── controllers/
│   │   ├── authController.ts       # Login, register, getMe
│   │   ├── projectController.ts    # Project CRUD
│   │   └── taskController.ts       # Task CRUD
│   ├── middleware/
│   │   └── auth.ts                 # JWT verification
│   ├── routes/
│   │   ├── auth.ts                 # /api/auth
│   │   ├── projects.ts             # /api/projects
│   │   └── tasks.ts                # /api/tasks
│   ├── lib/
│   │   └── prisma.ts               # Database client
│   └── seed.ts                     # Demo data
├── prisma/
│   └── schema.prisma               # Database models
├── package.json                    # Dependencies
├── tsconfig.json                   # TypeScript config
└── .env                            # Environment variables
```

## API Quick Start

### 1. Register
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "name": "User Name",
    "password": "password123"
  }'
```

**Response**: `{ "token": "...", "user": { "id": 1, "email": "...", ... } }`

### 2. Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

**Response**: `{ "token": "...", "user": { ... } }`

### 3. Use Token for Protected Routes

Store the token from response, then use in subsequent requests:

```bash
TOKEN="your_token_here"

# Get current user
curl -X GET http://localhost:3001/api/auth/me \
  -H "Authorization: Bearer $TOKEN"

# Create project
curl -X POST http://localhost:3001/api/projects \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Project",
    "description": "A cool project"
  }'

# Create task
curl -X POST http://localhost:3001/api/tasks \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Task",
    "status": "todo",
    "priority": "high",
    "projectId": 1
  }'
```

## Database Models

### User
```typescript
{
  id: number          // Auto-increment
  email: string       // Unique
  name: string
  password: string    // Hashed with bcryptjs
  createdAt: Date
  projects: Project[] // One-to-many
}
```

### Project
```typescript
{
  id: number
  title: string
  description?: string
  createdAt: Date
  updatedAt: Date
  userId: number      // FK to User
  user: User
  tasks: Task[]       // One-to-many
}
```

### Task
```typescript
{
  id: number
  title: string
  description?: string
  status: "todo" | "in_progress" | "done"  // Default: "todo"
  priority: "low" | "medium" | "high"      // Default: "medium"
  dueDate?: Date
  createdAt: Date
  updatedAt: Date
  projectId: number   // FK to Project
  project: Project
}
```

## All Endpoints

### Authentication (`/api/auth`)
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/register` | No | Register new user |
| POST | `/login` | No | Login user |
| GET | `/me` | Yes | Get current user |

### Projects (`/api/projects`)
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/` | Yes | List all projects |
| GET | `/:id` | Yes | Get single project |
| POST | `/` | Yes | Create project |
| PUT | `/:id` | Yes | Update project |
| DELETE | `/:id` | Yes | Delete project |

### Tasks (`/api/tasks`)
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/project/:projectId` | Yes | Get project tasks |
| POST | `/` | Yes | Create task |
| PUT | `/:id` | Yes | Update task |
| DELETE | `/:id` | Yes | Delete task |

## Environment Variables

Located in `/server/.env`:

```env
DATABASE_URL="file:./dev.db"              # SQLite database path
JWT_SECRET="staccio-secret-key-..."       # Change in production!
PORT=3001                                  # Server port
```

## Demo User (After Seeding)

```
Email:    demo@staccio.app
Password: password123
```

Includes 2 projects with 8 sample tasks.

## Key Features

✅ User authentication with JWT tokens
✅ Password hashing (bcryptjs, 12 salt rounds)
✅ Complete CRUD for projects and tasks
✅ Input validation (Zod)
✅ Ownership verification (no cross-user access)
✅ Proper HTTP status codes
✅ Comprehensive error handling
✅ TypeScript strict mode
✅ SQLite with Prisma ORM
✅ CORS enabled for localhost:5173

## Scripts

```bash
npm run dev              # Development with hot reload
npm run build           # Compile TypeScript
npm start               # Run compiled version
npm run db:migrate      # Run Prisma migrations
npm run db:studio       # Visual database manager
npx prisma db seed      # Seed with demo data
```

## Error Codes

| Code | Meaning |
|------|---------|
| 200 | Success (GET, PUT) |
| 201 | Created (POST) |
| 400 | Bad request (validation error) |
| 401 | Unauthorized (missing/invalid token) |
| 403 | Forbidden (not owner) |
| 404 | Not found |
| 500 | Server error |

## Testing with Postman

1. Create POST request to `http://localhost:3001/api/auth/login`
2. Body (JSON):
   ```json
   {
     "email": "demo@staccio.app",
     "password": "password123"
   }
   ```
3. Copy `token` from response
4. For protected endpoints:
   - Headers tab
   - Add `Authorization: Bearer {token}`

## Troubleshooting

**Port 3001 already in use?**
```bash
PORT=3002 npm run dev
```

**Database locked?**
```bash
rm dev.db
npm run db:migrate
npx prisma db seed
```

**Module not found?**
```bash
npm install
```

**TypeScript errors?**
```bash
npm run build
```

## Production Deployment

1. Change JWT_SECRET to strong random string
2. Set environment variables properly
3. Build: `npm run build`
4. Start: `npm start` (or use PM2)
5. Consider using SSL/HTTPS
6. Add rate limiting middleware
7. Set up proper logging

## Architecture

```
Client Request
    ↓
CORS & JSON Parser (index.ts)
    ↓
Route Handler
    ↓
Auth Middleware (if protected)
    ↓
Controller Function
    ↓
Zod Validation
    ↓
Ownership Check
    ↓
Prisma Database Query
    ↓
Response
```

## Security Checklist

✅ Passwords hashed with bcryptjs (12 rounds)
✅ JWT tokens expire after 7 days
✅ Bearer token authentication
✅ CORS restricted to localhost:5173
✅ Input validation with Zod
✅ Ownership verification on all resources
✅ No SQL injection (Prisma)
✅ No sensitive data in responses
✅ Proper error messages (no enumeration)
✅ TypeScript strict mode

---

**For detailed documentation, see:**
- `README.md` - Complete API documentation
- `SETUP_INSTRUCTIONS.md` - Step-by-step setup
- `FILE_MANIFEST.md` - Detailed file descriptions
