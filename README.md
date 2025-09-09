# Assignment API

A Node.js REST API with JWT authentication, Express framework, and Swagger documentation.

## Features

- 🔐 JWT Bearer Token Authentication
- 📚 Swagger API Documentation
- 🛡️ Security middleware (Helmet, CORS)
- 📝 JSON file-based user storage
- 🔒 Role-based access control (Admin/User)
- 🚀 Express.js framework

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file (already included) with:
   ```
   PORT=3000
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRES_IN=24h
   NODE_ENV=development
   ```

## Usage

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

The API will be available at `http://localhost:3000`

## API Documentation

Visit `http://localhost:3000/api-docs` for interactive Swagger documentation.

## Authentication

### Sample Users
The API includes sample users in `data/users.json`:

| Username | Password | Role  |
|----------|----------|-------|
| admin    | password | admin |
| user1    | password | user  |
| user2    | password | user  |

### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "password"}'
```

### Using Protected Routes
```bash
curl -X GET http://localhost:3000/users/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## API Endpoints

### Public Endpoints
- `GET /` - Health check
- `POST /auth/login` - User login
- `GET /auth/verify` - Verify JWT token

### Protected Endpoints (Requires JWT)
- `GET /protected` - Example protected route
- `GET /users/profile` - Get current user profile

### Admin Only Endpoints
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID

## Project Structure

```
api/
├── config/
│   └── swagger.js          # Swagger configuration
├── data/
│   └── users.json          # Sample user data
├── middleware/
│   └── auth.js             # JWT authentication middleware
├── routes/
│   ├── auth.js             # Authentication routes
│   └── users.js            # User management routes
├── .env                    # Environment variables
├── .gitignore             # Git ignore file
├── index.js               # Main server file
└── package.json           # Dependencies and scripts
```
