# Netflix-Style Movie Application

A full-stack Netflix-inspired web application built with React (Vite) and Node.js/Express, featuring user authentication and movie search functionality using the OMDB API.

## Features

- 🔐 **Secure Authentication System**
  - User registration and login
  - JWT-based authentication with HTTP-only cookies
  - Password hashing with bcrypt
  - Protected routes

- 🎬 **Movie Search & Discovery**
  - Search movies using OMDB API
  - Netflix-style grid layout
  - Movie details modal with full information
  - Add/remove favorite movies

- 🎨 **Modern UI/UX**
  - Netflix-inspired dark theme
  - Fully responsive design (mobile & desktop)
  - Loading states and error handling
  - Smooth animations and transitions

## Tech Stack

### Frontend
- React 18 (Vite)
- React Router DOM
- Axios
- Tailwind CSS
- Context API

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (jsonwebtoken)
- bcryptjs
- cookie-parser
- CORS

## Project Structure

```
Netflix Project/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── movieController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── movieRoutes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── LoadingSpinner.jsx
    │   │   ├── MovieCard.jsx
    │   │   ├── MovieModal.jsx
    │   │   ├── Navbar.jsx
    │   │   └── PrivateRoute.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── hooks/
    │   │   └── useDebounce.js
    │   ├── pages/
    │   │   ├── Dashboard.jsx
    │   │   ├── Login.jsx
    │   │   ├── NotFound.jsx
    │   │   └── Signup.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── .env.example
    ├── .gitignore
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    └── vite.config.js
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your configuration:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/netflix-app
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   ```

5. Make sure MongoDB is running on your system.

6. Start the backend server:
   ```bash
   npm run dev
   ```

   The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file:
   ```env
   VITE_API_URL=http://localhost:5000/api
   VITE_OMDB_API_KEY=1f211d79
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication Routes

- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user (protected)

### Movie Routes

- `POST /api/movies/favorites` - Add movie to favorites (protected)
- `DELETE /api/movies/favorites` - Remove movie from favorites (protected)
- `GET /api/movies/favorites` - Get user's favorite movies (protected)

## Usage

1. **Sign Up**: Create a new account with your full name, email, and password
2. **Login**: Sign in with your credentials
3. **Search Movies**: Use the search bar to find movies (minimum 3 characters)
4. **View Details**: Click on any movie card to see full details in a modal
5. **Add Favorites**: Click the favorite button in the movie modal to save movies
6. **Logout**: Click the logout button in the navbar

## Form Validation

### Signup Form
- Full Name: Required
- Email: Required, valid email format
- Password: Required, minimum 6 characters, must contain uppercase, lowercase, and number
- Confirm Password: Must match password

### Login Form
- Email: Required, valid email format
- Password: Required

## Security Features

- Passwords are hashed using bcrypt
- JWT tokens stored in HTTP-only cookies
- Protected routes require authentication
- CORS configured for frontend origin
- Environment variables for sensitive data

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `NODE_ENV` - Environment (development/production)
- `FRONTEND_URL` - Frontend URL for CORS

### Frontend (.env)
- `VITE_API_URL` - Backend API URL
- `VITE_OMDB_API_KEY` - OMDB API key

## Production Build

### Frontend
```bash
cd frontend
npm run build
```

The build output will be in the `dist` folder.

### Backend
```bash
cd backend
npm start
```

## Troubleshooting

1. **MongoDB Connection Error**: Ensure MongoDB is running and the connection string is correct
2. **CORS Errors**: Check that `FRONTEND_URL` in backend `.env` matches your frontend URL
3. **JWT Errors**: Verify `JWT_SECRET` is set in backend `.env`
4. **API Errors**: Check that OMDB API key is valid and set in frontend `.env`

## License

This project is open source and available for educational purposes.

## Acknowledgments

- OMDB API for movie data
- Netflix for design inspiration
