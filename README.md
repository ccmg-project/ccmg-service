# CCMG Service

A professional NestJS backend service with MongoDB, featuring database abstraction layer for future flexibility.

## 🚀 Features

- ✅ **RESTful API** with full CRUD operations
- ✅ **Repository Pattern** for database abstraction
- ✅ **MongoDB** with Mongoose (easily switchable to PostgreSQL/MySQL)
- ✅ **API Versioning** (v1)
- ✅ **Swagger Documentation** at `/api`
- ✅ **Global Validation** with class-validator
- ✅ **Error Handling** with global exception filter
- ✅ **Request Logging** with interceptors
- ✅ **Rate Limiting** (100 requests/minute)
- ✅ **Security Headers** with Helmet
- ✅ **CORS** enabled
- ✅ **TypeScript Strict Mode**
- ✅ **Environment Validation**

## 📋 Prerequisites

- Node.js >= 18
- MongoDB >= 6.0
- npm or yarn

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Update .env with your configuration
```

## ⚙️ Environment Variables

```bash
# Database
MONGO_URI=mongodb://localhost:27017/ccmg-db

# Server
PORT=3000
NODE_ENV=development

# CORS
CORS_ORIGIN=http://localhost:3000
```

## 🏃 Running the Application

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod

# Debug mode
npm run start:debug
```

## 📚 API Documentation

After starting the application, visit:
- **Swagger UI**: http://localhost:3000/api
- **API Base URL**: http://localhost:3000/v1

## 🔌 API Endpoints

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/v1/users` | Create a new user |
| GET | `/v1/users` | Get all users |
| GET | `/v1/users/:uid` | Get user by UID |
| PATCH | `/v1/users/:uid` | Update user by UID |
| DELETE | `/v1/users/:uid` | Delete user by UID |

### Example Request

```bash
# Create user
curl -X POST http://localhost:3000/v1/users \
  -H "Content-Type: application/json" \
  -d '{
    "uid": "user-123",
    "username": "john_doe",
    "email": "john@example.com"
  }'
```

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 🏗️ Architecture

### Repository Pattern

The project uses Repository Pattern for database abstraction:

```
Controllers → Services → Repository Interface → MongoDB Implementation
```

**Benefits:**
- Easy to switch databases (MongoDB → PostgreSQL/MySQL)
- Better testability (mock repositories)
- Separation of concerns
- Business logic independent of database

### Project Structure

```
src/
├── common/
│   ├── constants/          # Injection tokens
│   ├── filters/            # Exception filters
│   ├── interceptors/       # Request/response interceptors
│   └── interfaces/         # Base repository interface
│
├── config/
│   ├── env.validation.ts   # Environment validation
│   └── mongo.config.ts     # MongoDB configuration
│
├── modules/
│   └── users/
│       ├── dtos/           # Data Transfer Objects
│       ├── interfaces/     # Repository interfaces
│       ├── repositories/   # Database implementations
│       ├── schemas/        # Mongoose schemas
│       ├── users.controller.ts
│       ├── users.service.ts
│       └── users.module.ts
│
├── app.module.ts
└── main.ts
```

## 🔐 Security

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: 100 requests per minute
- **Validation**: Input validation with class-validator
- **Error Handling**: Consistent error responses

## 📝 Code Quality

```bash
# Lint
npm run lint

# Format
npm run format
```

## 🐳 Docker Support

```bash
# Build image
docker build -t ccmg-service .

# Run with docker-compose
docker-compose up
```

## 🔄 Database Migration (Future)

To switch from MongoDB to PostgreSQL:

1. Install TypeORM and PostgreSQL driver:
```bash
npm install --save @nestjs/typeorm typeorm pg
```

2. Update `.env`:
```bash
DB_TYPE=postgres
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_NAME=ccmg_db
```

3. No code changes needed! The repository pattern handles it.

## 📄 License

UNLICENSED

## 👥 Author

Your Name

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
