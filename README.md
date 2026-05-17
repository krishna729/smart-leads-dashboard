# Smart Leads Dashboard

A full-stack Lead Management Application built with **MERN Stack** featuring JWT authentication, advanced filtering, pagination, and role-based access control.

## 🌐 Live Demo

- **Frontend:** [https://smart-leads-dashboard-chi.vercel.app](https://smart-leads-dashboard-chi.vercel.app)
- **Backend API:** [https://smart-leads-dashboard-b8ct.onrender.com](https://smart-leads-dashboard-b8ct.onrender.com)

---

## ✨ Key Features

- **User Authentication** - Secure JWT-based authentication with bcryptjs password hashing
- **Lead Management** - Create, Read, Update, and Delete leads with ease
- **Advanced Filtering** - Filter leads by Status, Source, and custom search
- **Debounced Search** - Optimized search with 500ms debounce for better performance
- **Pagination** - Efficient pagination with 10 records per page
- **CSV Export** - Download leads as CSV file for external use
- **Role-Based Access Control** - Admin and Sales User roles with different permissions
- **Responsive Design** - Mobile-friendly interface with Tailwind CSS
- **Real-time Updates** - Instant lead updates across the dashboard

---

## 🔐 Test Credentials

### Admin Account
```
Email: abhishek89@gmail.com
Password: abhi@123
```
*Admin can create, read, update, and delete leads*

### Sales User Account
```
Email: mrinal43@gmail.com
Password: mrinal43
```
*Sales user can create, read, and update leads (no delete permission)*

---

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI library with hooks
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client with interceptors
- **React Router DOM** - Client-side routing
- **Vite** - Next-generation build tool

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing library
- **TypeScript** - Type-safe backend

### Deployment
- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

---

## 📋 Prerequisites

Before running the application locally, ensure you have:

- Node.js v16 or higher
- npm or yarn package manager
- MongoDB Atlas account (for local MongoDB connection)
- Git

---

## ⚙️ Installation & Local Setup

### Clone the Repository

```bash
git clone https://github.com/krishna729/smart-leads-dashboard.git
cd smart-leads-dashboard
```

### Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` folder with the following environment variables:

```
PORT=5000
MONGO_URI=mongodb+srv://admin:password@cluster0...
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

Start the backend server:

```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

In a new terminal, navigate to the frontend folder:

```bash
cd client
npm install
```

Create a `.env` file in the `client` folder:

```
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

---

## 📡 API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user and get JWT token |

### Leads

| Method | Endpoint | Description | Auth Required | Role |
|--------|----------|-------------|---|---|
| GET | `/api/leads` | Get all leads with filters | ✅ | User/Admin |
| GET | `/api/leads/:id` | Get single lead by ID | ✅ | User/Admin |
| POST | `/api/leads` | Create a new lead | ✅ | User/Admin |
| PUT | `/api/leads/:id` | Update a lead | ✅ | User/Admin |
| DELETE | `/api/leads/:id` | Delete a lead | ✅ | Admin Only |

---

## 🔍 Query Parameters

### Get Leads with Filters

```
GET /api/leads?status=New&source=Website&search=rahul&sort=latest&page=1&limit=10
```

**Parameters:**
- `status` - Filter by lead status (New, Contacted, Qualified, etc.)
- `source` - Filter by lead source (Website, Email, Phone, etc.)
- `search` - Search by lead name or email
- `sort` - Sort order: `latest` (default) or `oldest`
- `page` - Page number (default: 1)
- `limit` - Records per page (default: 10)

---

## 📝 Request/Response Examples

### Register User

**Request:**
```json
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123",
  "role": "sales"
}
```

**Response:**
```json
{
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "sales"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Login User

**Request:**
```json
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Response:**
```json
{
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "sales"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Create Lead

**Request:**
```json
POST /api/leads
Content-Type: application/json
Authorization: Bearer <token>

{
  "name": "Rahul Singh",
  "email": "rahul@gmail.com",
  "status": "New",
  "source": "Website"
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "name": "Rahul Singh",
  "email": "rahul@gmail.com",
  "status": "New",
  "source": "Website",
  "createdBy": "507f1f77bcf86cd799439011",
  "createdAt": "2026-05-17T10:30:00.000Z",
  "updatedAt": "2026-05-17T10:30:00.000Z"
}
```

---

## ✅ Features Implemented

### Core Functionality
- ✅ User Registration with role selection
- ✅ User Login with JWT authentication
- ✅ Password hashing using bcryptjs
- ✅ Protected API routes with middleware
- ✅ Lead CRUD operations
- ✅ Real-time lead updates

### Advanced Features
- ✅ Advanced filtering (Status, Source)
- ✅ Debounced search functionality
- ✅ Pagination with skip-limit approach
- ✅ CSV export of leads
- ✅ Role-based access control (Admin/Sales)
- ✅ Error handling and validation
- ✅ Form validation on frontend

### UI/UX
- ✅ Responsive design for all devices
- ✅ Loading states and spinners
- ✅ Empty states for better UX
- ✅ Error messages and alerts
- ✅ Clean and modern UI with Tailwind CSS
- ✅ Interactive modals for add/edit leads

---

## 🚀 Deployment Guide

### Frontend Deployment (Vercel)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Set root directory to `client`
5. Add environment variable: `VITE_API_BASE_URL`
6. Deploy

### Backend Deployment (Render)

1. Push code to GitHub
2. Go to [render.com](https://render.com)
3. Create new Web Service
4. Connect your GitHub repository
5. Set root directory to `server`
6. Add environment variables (MONGO_URI, JWT_SECRET)
7. Deploy

---

## 📊 Database Schema

### User Model
```
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (admin/sales),
  createdAt: Date,
  updatedAt: Date
}
```

### Lead Model
```
{
  name: String,
  email: String,
  status: String (New/Contacted/Qualified/etc),
  source: String (Website/Email/Phone/etc),
  createdBy: ObjectId (reference to User),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🐛 Common Issues & Solutions

### Issue: "No leads found" after login
**Solution:** Leads are filtered by the user who created them. Create a new lead or check if you created any leads.

### Issue: Backend connection error
**Solution:** Verify MONGO_URI is correct and IP whitelist is configured in MongoDB Atlas.

### Issue: CORS errors
**Solution:** Ensure backend is running and VITE_API_BASE_URL is correctly set in frontend .env

### Issue: Login fails with correct credentials
**Solution:** Clear browser cache/cookies and try again. Check if user exists in MongoDB.

---

## 📞 Support & Contact

For issues or questions, please refer to the GitHub repository or contact the developer.

---

## 📜 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Krishna Bera**

- GitHub: [@krishna729](https://github.com/krishna729)
---

## 🙏 Acknowledgments

- MongoDB Atlas for database hosting
- Render for backend deployment
- Vercel for frontend deployment
- React and Node.js communities

---

**Built with ❤️ for ServiceHive Internship Program**

Last Updated: May 17, 2026