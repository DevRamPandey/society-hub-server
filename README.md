# Anupam Apartment - Server

This is the backend API for the Anupam Apartment Society Management System. It is built using Express.js and MongoDB and provides a secure, role-based RESTful API for the frontend application.

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (via Mongoose)
- **Authentication**: JWT (JSON Web Tokens) with HTTP-only cookies
- **File Uploads**: Cloudinary & Multer
- **CORS**: Configured dynamically for secure credential passing.

## Features
1. **Role-Based Authentication**: Secure JWT cookie-based login, logout, and registration with role checking (`tenant`, `owner`, `guard`, `admin`, `super_admin`, `broker`, `supervisor`).
2. **Society Management Modules**:
   - `auth`: Authentication and current user sessions.
   - `users`: Admin control over user statuses and roles.
   - `flats`: CRUD for apartment units and occupancy status.
   - `residents`: Managing residents and assigning them to flats.
   - `vehicles`: Vehicle registration and search.
   - `tickets`: Complaint and request management.
   - `staff`: Managing guards, maintenance, and support staff.
3. **Global Error Handling**: Standardized API error responses and async error catching.
4. **Vercel Serverless Ready**: The `api/index.js` acts as the serverless entry point for Vercel deployment.

## Scripts

In the `server` directory, you can run:

### `npm install`
Installs all backend dependencies.

### `npm run dev`
Starts the server in development mode using `nodemon` on `http://localhost:5001`. The server will automatically reload if you change any source files.

### `npm start`
Starts the server using standard node for production environments.

## Environment Variables
Create a `.env` file in the `server` directory based on the following template:

```env
PORT=5001
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=30d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLOUDINARY_URL=your_cloudinary_url
```

## Directory Structure
- `/api/index.js` - Main entry point and Express application setup.
- `/src/config` - Database and 3rd party configurations (MongoDB, Cloudinary).
- `/src/controllers` - Business logic and request handling.
- `/src/middlewares` - Custom middlewares (Auth, Error Handler, Multer).
- `/src/models` - Mongoose schemas.
- `/src/routes` - Express route definitions.
- `/src/utils` - Helper classes (`ApiError`, `ApiResponse`, `asyncHandler`).
