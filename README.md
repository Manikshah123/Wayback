# Lost & Found Hub 🎓

A comprehensive web application for university students to report and find lost items on campus.

## Features

✅ **User Authentication** - JWT-based secure login and registration  
✅ **Item Management** - Post lost/found items with image uploads  
✅ **Search & Filter** - Advanced search by keyword, category, and type  
✅ **Tracking System** - Auto-generated tracking IDs for each report  
✅ **Dashboard** - Personal dashboard to manage, edit, and resolve reports  
✅ **Image Upload** - Local file storage with Multer (5MB limit)  
✅ **Responsive Design** - Mobile-friendly UI with Tailwind CSS  
✅ **Zero-Config Database** - Supports local MongoDB, MongoDB Atlas, and automatic in-memory fallback  

## Tech Stack

### Backend

- **Node.js & Express** - RESTful API server
- **MongoDB** - Document database
- **Mongoose** - MongoDB ODM
- **Multer** - File upload handling
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **mongodb-memory-server** - Built-in fallback database for instant local development

### Frontend

- **React 18** - UI framework
- **Vite** - Build tool & dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Axios** - HTTP client

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- *(Optional)* MongoDB running locally on `mongodb://127.0.0.1:27017` or a MongoDB Atlas URI (if not present, an embedded in-memory MongoDB server starts automatically!)

## Quick Start

### 1. Install all dependencies

From the project root:

```bash
npm run install-all
```

Or from the `Wayback` directory:

```bash
cd Wayback
npm run install-all
```

### 2. Configure Environment

The backend environment file is located at `Wayback/backend/.env`:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/uni_lost_found
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

> **Note:** If you do not have MongoDB installed or running locally, the server will automatically launch an in-memory MongoDB instance for seamless testing.

### 3. Run the Application

From either the root workspace or `Wayback`:

```bash
npm start
```

This starts both the backend and frontend concurrently:
- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:5001/api](http://localhost:5001/api)

---

## Running Components Separately

### Start Backend Only

```bash
npm run backend
# or for auto-reload dev mode:
npm run backend:dev
```

### Start Frontend Only

```bash
npm run frontend
```

---

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile (protected)

### Items

- `GET /api/items` - Get all items
- `GET /api/items/search` - Search items (filters: `keyword`, `category`, `type`)
- `GET /api/items/:id` - Get item by ID
- `POST /api/items` - Create new item (protected, multipart/form-data)
- `PUT /api/items/:id` - Update item (protected)
- `PATCH /api/items/:id/resolve` - Toggle item status between Active and Resolved (protected)
- `DELETE /api/items/:id` - Delete resolved item (protected)
- `GET /api/items/my-items` - Get logged-in user's items (protected)

---

## Project Structure

```
MFEF PROJECT/
├── package.json                 # Workspace root scripts
├── Wayback/
│   ├── backend/                 # Backend API
│   │   ├── controllers/         # Route controllers (auth, item)
│   │   ├── middleware/          # Auth JWT & Multer upload middleware
│   │   ├── models/              # Mongoose schemas (User, Item)
│   │   ├── routes/              # Express route definitions
│   │   ├── uploads/             # Image file storage
│   │   ├── .env                 # Environment configuration
│   │   ├── server.js            # Main server entrypoint
│   │   └── package.json
│   │
│   ├── frontend/                # Frontend SPA
│   │   ├── src/
│   │   │   ├── api/             # Axios instance configuration
│   │   │   ├── components/      # Reusable UI (Navigation, ItemCard)
│   │   │   ├── context/         # AuthContext state management
│   │   │   ├── pages/           # Pages (Home, Browse, Post, Dashboard, etc.)
│   │   │   ├── App.jsx
│   │   │   └── main.jsx
│   │   ├── index.html
│   │   ├── vite.config.js
│   │   └── package.json
│   │
│   ├── package.json             # Wayback scripts (concurrently runner)
│   └── README.md
```

## License

ISC
