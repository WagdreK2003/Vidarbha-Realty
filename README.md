# 🏠 VidarbhaRealty — Full Stack MERN Real Estate Platform

A complete real estate classified platform for the **Vidarbha region** of Maharashtra, India — covering Nagpur, Amravati, Yavatmal, Akola, and Washim.

---

## 📁 Project Structure

```
vidarbha-realty/
├── backend/                    # Node.js + Express API
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # User auth & profile
│   │   ├── propertyController.js
│   │   ├── messageController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   ├── auth.js             # JWT middleware
│   │   └── upload.js           # Multer image upload
│   ├── models/
│   │   ├── User.js
│   │   ├── Property.js
│   │   ├── Message.js
│   │   └── Admin.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── propertyRoutes.js
│   │   ├── messageRoutes.js
│   │   └── adminRoutes.js
│   ├── uploads/                # Uploaded property images
│   ├── seed.js                 # Sample data seeder
│   ├── server.js               # Express entry point
│   ├── .env                    # Environment variables
│   └── package.json
│
└── frontend/                   # React.js app
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── admin/          # AdminLayout + CSS
    │   │   ├── common/         # ProtectedRoute, AdminRoute
    │   │   ├── layout/         # Navbar, Footer
    │   │   └── property/       # PropertyCard, PropertyFilter
    │   ├── context/
    │   │   └── AuthContext.js  # Global auth state
    │   ├── pages/
    │   │   ├── admin/          # Dashboard, Users, Properties, Messages
    │   │   ├── HomePage.js
    │   │   ├── PropertiesPage.js
    │   │   ├── PropertyDetailPage.js
    │   │   ├── AddPropertyPage.js
    │   │   ├── EditPropertyPage.js
    │   │   ├── ProfilePage.js
    │   │   ├── MessagesPage.js
    │   │   ├── MessageDetailPage.js
    │   │   ├── SavedPropertiesPage.js
    │   │   ├── LoginPage.js
    │   │   ├── RegisterPage.js
    │   │   └── StaticPages.js  # About, Services, Contact, Terms, 404
    │   ├── utils/
    │   │   └── api.js          # Axios instance
    │   ├── App.js
    │   ├── index.js
    │   └── index.css           # Global design tokens
    └── package.json
```

---

## ⚙️ Prerequisites

Make sure these are installed on your machine:

| Requirement | Version | Link |
|-------------|---------|------|
| Node.js | 18+ | https://nodejs.org |
| MongoDB Community | 6+ | https://www.mongodb.com/try/download/community |
| npm | 9+ | Comes with Node.js |

---

## 🚀 Setup Instructions

### Step 1 — Clone / Extract the Project

```bash
cd vidarbha-realty
```

### Step 2 — Start MongoDB

Make sure MongoDB is running locally:

```bash
# On Windows (run as Administrator)
net start MongoDB

# On macOS (with Homebrew)
brew services start mongodb-community

# On Linux
sudo systemctl start mongod
```

Verify MongoDB is running:
```bash
mongosh
# You should see the MongoDB shell prompt
```

### Step 3 — Setup the Backend

```bash
cd backend
npm install
```

The `.env` file is pre-configured:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/vidarbha_realty
JWT_SECRET=vidarbha_realty_super_secret_jwt_key_2024
JWT_EXPIRE=30d
ADMIN_JWT_SECRET=vidarbha_admin_super_secret_key_2024
```

> **Note:** Change the JWT secrets in production!

Seed sample data (optional but recommended):
```bash
npm run seed
```

Start the backend:
```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

Backend runs at: **http://localhost:5000**

### Step 4 — Setup the Frontend

Open a **new terminal**:

```bash
cd frontend
npm install
npm start
```

Frontend runs at: **http://localhost:3000**

---

## 🔐 Login Credentials

### Admin Panel
| Field | Value |
|-------|-------|
| URL | http://localhost:3000/admin/login |
| Email | admin@vidarbharealty.com |
| Password | admin123 |

### Demo Users (created by seed)

| Name | Email | Password | City |
|------|-------|----------|------|
| Rajesh Sharma | rajesh@example.com | password123 | Nagpur |
| Priya Deshmukh | priya@example.com | password123 | Amravati |
| Sunil Thakre | sunil@example.com | password123 | Yavatmal |
| Anita Wankhede | anita@example.com | password123 | Akola |
| Vikram Patil | vikram@example.com | password123 | Washim |

---

## 🌐 Application Routes

### Public Pages
| Route | Description |
|-------|-------------|
| `/` | Home page with hero, recent & recommended properties |
| `/properties` | Browse all properties with filters |
| `/properties/:id` | Property detail page |
| `/about` | About us page |
| `/services` | Services page |
| `/contact` | Contact form |
| `/terms` | Terms & conditions |
| `/login` | User login |
| `/register` | User registration |

### Protected (Login Required)
| Route | Description |
|-------|-------------|
| `/add-property` | Add a new property listing |
| `/edit-property/:id` | Edit your property |
| `/profile` | View/edit your profile and listings |
| `/messages` | Inbox and sent messages |
| `/messages/:id` | View message thread + reply |
| `/saved` | Saved/favourite properties |

### Admin Panel
| Route | Description |
|-------|-------------|
| `/admin/login` | Admin login |
| `/admin/dashboard` | Stats, charts, recent activity |
| `/admin/users` | Manage all users (block/unblock) |
| `/admin/properties` | Manage all listings (delete) |
| `/admin/messages` | Monitor all messages |

---

## 🔗 API Endpoints

### Auth
```
POST   /api/auth/register         Register new user
POST   /api/auth/login            Login user
GET    /api/auth/profile          Get current user profile (protected)
PUT    /api/auth/profile          Update profile (protected)
POST   /api/auth/save-property/:id  Toggle save property (protected)
```

### Properties
```
GET    /api/properties            List properties (with filters + pagination)
GET    /api/properties/recent     Recent 8 listings (public)
GET    /api/properties/recommended  City-based recommendations (protected)
GET    /api/properties/my-listings  User's own listings (protected)
GET    /api/properties/:id        Property details
POST   /api/properties            Create listing (protected, multipart)
PUT    /api/properties/:id        Update listing (protected, multipart)
DELETE /api/properties/:id        Soft-delete listing (protected)
POST   /api/properties/save/:id   Toggle favourite (protected)
```

### Messages
```
POST   /api/messages/send         Send message to property owner (protected)
POST   /api/messages/reply/:id    Reply to a message (protected)
GET    /api/messages/inbox        Received messages (protected)
GET    /api/messages/sent         Sent messages (protected)
GET    /api/messages/unread-count  Unread count (protected)
GET    /api/messages/:id          Message thread detail (protected)
```

### Admin (Admin JWT required)
```
POST   /api/admin/login           Admin login
GET    /api/admin/dashboard       Dashboard stats + charts data
GET    /api/admin/users           All users (paginated + search)
PUT    /api/admin/users/:id/block  Toggle block/unblock user
GET    /api/admin/properties      All properties (paginated + filters)
DELETE /api/admin/properties/:id  Remove listing
GET    /api/admin/messages        All messages (paginated)
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary Color | `#C8562A` (burnt orange) |
| Font Display | Playfair Display (serif) |
| Font Body | DM Sans (sans-serif) |
| Border Radius | 12px (cards), 8px (inputs) |
| Theme | Light — white + warm tones |

---

## 🗄️ MongoDB Collections

### users
```json
{
  "name": "string",
  "email": "string (unique)",
  "password": "hashed",
  "contactNumber": "string",
  "city": "Nagpur | Amravati | Yavatmal | Akola | Washim",
  "savedProperties": ["ObjectId"],
  "isBlocked": false
}
```

### properties
```json
{
  "title": "string",
  "description": "string",
  "price": "number",
  "city": "string",
  "area": "string",
  "propertyType": "House | Flat | Plot | Villa | Shop | Office | Warehouse | Farm Land",
  "images": ["string (path)"],
  "owner": "ObjectId → User",
  "status": "Available | Sold",
  "bedrooms": "number",
  "bathrooms": "number",
  "squareFeet": "number",
  "isActive": true,
  "views": "number",
  "savedBy": ["ObjectId"]
}
```

### messages
```json
{
  "property": "ObjectId → Property",
  "sender": "ObjectId → User",
  "receiver": "ObjectId → User",
  "subject": "string",
  "message": "string",
  "parentMessage": "ObjectId | null",
  "isRead": false,
  "replies": ["ObjectId"]
}
```

### admins
```json
{
  "name": "string",
  "email": "string",
  "password": "hashed",
  "role": "superadmin"
}
```

---

## 🏷️ Features Checklist

- ✅ User registration & login (JWT auth)
- ✅ Profile management (name, phone, city)
- ✅ Property listing with image upload (Multer)
- ✅ City-based smart recommendations
- ✅ Advanced property search & filters
- ✅ Pagination (properties listing)
- ✅ Internal messaging system with reply threads
- ✅ Unread message count badge
- ✅ Save / favourite properties
- ✅ Property status (Available / Sold)
- ✅ View counter on properties
- ✅ Admin dashboard with Recharts
- ✅ Admin user block/unblock
- ✅ Admin property removal
- ✅ Admin message monitoring
- ✅ Fully responsive design
- ✅ Light theme with modern UI
- ❌ No email verification
- ❌ No map integration
- ❌ No payment gateway

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Recharts |
| Styling | Pure CSS with design tokens |
| HTTP Client | Axios |
| Backend | Node.js 18, Express 4 |
| Database | MongoDB (Mongoose ODM) |
| Auth | JWT (jsonwebtoken) |
| File Upload | Multer |
| Password | bcryptjs |
| Notifications | react-hot-toast |
| Icons | react-icons (Feather) |

---

## 🐛 Common Issues

**MongoDB connection error:**
> Make sure MongoDB service is running. Run `mongosh` to verify.

**Port already in use:**
> Change `PORT` in `.env` to `5001` and update `proxy` in `frontend/package.json`

**Images not showing:**
> Backend must be running on port 5000. Images are served from `/uploads/` directory.

**CORS error:**
> Check that `CORS origin` in `server.js` matches your frontend URL (`http://localhost:3000`).

---

## 📞 Support

For issues or questions:
- Email: info@vidarbharealty.com
- Platform: VidarbhaRealty Admin Panel

---

*Built with ❤️ for the people of Vidarbha, Maharashtra*
