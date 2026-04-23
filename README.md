# Lost & Found Hub 🎓

A comprehensive web application for university students to report and find lost items on campus.

## Features

✅ **User Authentication** - JWT-based secure login and registration
✅ **Item Management** - Post lost/found items with image uploads
✅ **Search & Filter** - Advanced search by keyword, category, and type
✅ **Tracking System** - Auto-generated tracking IDs for each report
✅ **Dashboard** - Personal dashboard to manage your reports
✅ **Image Upload** - Local file storage with Multer (5MB limit)
✅ **Responsive Design** - Mobile-friendly UI with Tailwind CSS

## Tech Stack

### Backend

- **Node.js & Express** - RESTful API server
- **MongoDB** - Document database
- **Mongoose** - MongoDB ODM
- **Multer** - File upload handling
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend

- **React 18** - UI framework
- **Vite** - Build tool
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Axios** - HTTP client

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally on `mongodb://localhost:27017`)
- npm or yarn

## Installation

### 1. Clone or navigate to the project

```bash
cd lostandfound
```

### 2. Install all dependencies

From the root directory:

```bash
npm run install-all
```

Or manually:

```bash
# Root
npm install

# Server
cd server
npm install

# Client
cd ../client
npm install
```

### 3. Start MongoDB

Ensure MongoDB is running on `mongodb://localhost:27017`

```bash
# On Windows
mongod

# On Mac/Linux
brew services start mongodb-community
# or
sudo systemctl start mongod
```

### 4. Configure Environment

The server `.env` file is already configured:

```
MONGO_URI=mongodb://localhost:27017/uni_lost_found
JWT_SECRET=your_jwt_secret_key_here_change_in_production
PORT=5000
NODE_ENV=development
```

## Running the Application

### Option 1: Run Both Server and Client Concurrently

From the root directory:

```bash
npm start
```

This will start:

- **Server**: http://localhost:5000
- **Client**: http://localhost:5173

### Option 2: Run Separately

#### Start Server Only

```bash
npm run server
# or for development with auto-reload
npm run server:dev
```

#### Start Client Only

```bash
npm run client
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Items

- `GET /api/items` - Get all items
- `GET /api/items/search` - Search items (filters: keyword, category, type)
- `GET /api/items/:id` - Get item by ID
- `POST /api/items` - Create new item (protected, multipart/form-data)
- `PATCH /api/items/:id/resolve` - Toggle item status (protected)
- `GET /api/items/my-items` - Get user's items (protected)

## Project Structure

```
lostandfound/
├── server/                      # Backend
│   ├── models/                 # Mongoose schemas
│   │   ├── User.js
│   │   └── Item.js
│   ├── controllers/            # Route controllers
│   │   ├── authController.js
│   │   └── itemController.js
│   ├── routes/                 # API routes
│   │   ├── authRoutes.js
│   │   └── itemRoutes.js
│   ├── middleware/             # Custom middleware
│   │   ├── auth.js
│   │   └── upload.js
│   ├── uploads/                # File storage directory
│   ├── .env                    # Environment configuration
│   ├── server.js              # Main server file
│   └── package.json
│
├── client/                      # Frontend
│   ├── src/
│   │   ├── pages/              # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Browse.jsx
│   │   │   ├── PostReport.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── components/         # Reusable components
│   │   │   ├── Navigation.jsx
│   │   │   └── ItemCard.jsx
│   │   ├── context/            # React Context
│   │   │   └── AuthContext.jsx
│   │   ├── api/                # API configuration
│   │   │   └── axios.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
│
├── package.json                 # Root package.json
└── README.md                    # This file
```

## Features Walkthrough

### 1. **User Registration & Login**

- Users can create an account with name, email, phone, and password
- JWT token is stored in localStorage for persistent login
- Password is hashed using bcryptjs

### 2. **Post a Report**

- Users can post lost or found items
- Image upload with preview before submission
- Auto-generated 6-character alphanumeric tracking ID
- Category selection from predefined list
- Image size limit: 5MB

### 3. **Browse & Search**

- View all active items in a responsive grid
- Search by keyword (title/description)
- Filter by item type (Lost/Found)
- Filter by category
- Real-time search results

### 4. **Dashboard**

- View all personal reports
- See statistics (active, resolved, total)
- Toggle item status between Active and Resolved
- Quick overview in table format

### 5. **Item Details**

- View full item information with image
- Display tracking ID
- Show reporter contact information
- Item status and creation date

## Database Schema

### User Model

```javascript
{
  name: String (required),
  email: String (unique, required),
  password: String (hashed, required),
  phone: String (required),
  createdAt: Date,
  updatedAt: Date
}
```

### Item Model

```javascript
{
  userId: ObjectId (ref: User),
  type: String (enum: ['Lost', 'Found']),
  title: String (required),
  description: String,
  category: String (enum: ['Electronics', 'Documents', 'Keys', 'Clothing', 'Accessories', 'Books', 'Other']),
  imagePath: String,
  trackingId: String (auto-generated unique),
  status: String (enum: ['Active', 'Resolved'], default: 'Active'),
  createdAt: Date,
  updatedAt: Date
}
```

## Error Handling

- All API calls wrapped in try/catch blocks
- User-friendly error messages displayed via alerts
- JWT validation on protected routes
- File upload validation (type and size)
- Mongoose schema validation

## Development Tips

### Testing Locally

1. **Create a test user**
   - Go to http://localhost:5173/register
   - Register with test credentials
   - You'll be automatically logged in

2. **Post an item**
   - Click "Post Report" in navigation
   - Fill in details and upload an image
   - You'll see the tracking ID upon creation

3. **Browse items**
   - Go to http://localhost:5173/browse
   - Try searching and filtering
   - Click on items to view details

4. **Check dashboard**
   - Go to http://localhost:5173/dashboard
   - View your posted items
   - Toggle status between Active and Resolved

## CORS Configuration

The server allows requests from `http://localhost:5173` (frontend development server).

To change this, update in `server/server.js`:

```javascript
app.use(
  cors({
    origin: "http://your-frontend-url",
    credentials: true,
  }),
);
```

## File Upload Storage

Images are stored in `/server/uploads/` directory with timestamps to ensure uniqueness.

Static files are served via:

```
http://localhost:5000/uploads/[filename]
```

## Future Enhancements

- [ ] Email notifications when item status changes
- [ ] Advanced filtering by location/date range
- [ ] User ratings and reviews
- [ ] Message system between users
- [ ] Admin dashboard for moderation
- [ ] Item recommendation based on search history
- [ ] Mobile app (React Native)
- [ ] Image compression before upload
- [ ] Cloud storage integration (AWS S3)

## Troubleshooting

### MongoDB Connection Error

- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- Verify MongoDB is listening on port 27017

### Port Already in Use

- Server port 5000: `netstat -ano | findstr :5000`
- Client port 5173: Kill the process using that port

### File Upload Issues

- Check `/server/uploads/` directory exists
- Verify file size is under 5MB
- Ensure file is a valid image format

### CORS Errors

- Verify frontend URL matches CORS configuration
- Check browser console for specific error message

## License

ISC

## Support

For issues or questions, please open an issue in the repository.

---

**Happy Finding! 🔍**
