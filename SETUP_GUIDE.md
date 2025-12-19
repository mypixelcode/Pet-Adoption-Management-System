# 🐾 Pet Adoption Management System - Setup Guide

## Quick Start Guide

### Prerequisites

Make sure you have installed:

- Node.js (v14+)
- MongoDB (running on default port 27017)
- A code editor (VS Code recommended)
- Terminal/Command Prompt

---

## 🚀 Step-by-Step Setup

### 1️⃣ Backend Setup

Open a terminal and navigate to the server folder:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create environment file:

```bash
# Copy the example file
cp .env.example .env

# Or on Windows:
copy .env.example .env
```

Edit the `.env` file with your settings:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pet-adoption
JWT_SECRET=your_secret_key_here_change_in_production
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

Seed the database with sample data:

```bash
npm run seed
```

Start the server:

```bash
npm run dev
```

✅ Server should be running on http://localhost:5000

---

### 2️⃣ Frontend Setup

Open a NEW terminal window and navigate to the client folder:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create environment file:

```bash
# Copy the example file
cp .env.example .env

# Or on Windows:
copy .env.example .env
```

The default settings should work:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the React application:

```bash
npm start
```

✅ App should open automatically at http://localhost:3000

---

## 🎯 Testing the Application

### Login Credentials

After running `npm run seed` in the server, you'll have these accounts:

**Admin Account:**

- Email: admin@petadopt.com
- Password: admin123

**Test User Account:**

- Email: john@example.com
- Password: password123

---

## 🧪 Testing Checklist

### As a Visitor:

1. ✅ Browse pets on home page
2. ✅ Search for pets by name (try "Max")
3. ✅ Filter by species (Dog, Cat, etc.)
4. ✅ View pet details
5. ✅ Navigate through pagination

### As a User:

1. ✅ Register a new account
2. ✅ Login with credentials
3. ✅ Browse and view pet details
4. ✅ Apply for a pet adoption
5. ✅ View your applications in "My Applications"
6. ✅ Check application status

### As an Admin:

1. ✅ Login with admin credentials
2. ✅ View dashboard statistics
3. ✅ Add a new pet
4. ✅ Edit existing pet
5. ✅ Delete a pet
6. ✅ View all applications
7. ✅ Approve an application
8. ✅ Reject an application with notes

---

## 📁 Project Structure Overview

```
pet-adoption-system/
├── server/              # Backend API
│   ├── models/         # Database schemas
│   ├── controllers/    # Business logic
│   ├── routes/         # API endpoints
│   ├── middleware/     # Auth & validation
│   └── server.js       # Entry point
│
├── client/             # Frontend React app
│   ├── src/
│   │   ├── components/ # Reusable components
│   │   ├── pages/      # Page components
│   │   ├── context/    # State management
│   │   └── utils/      # Helper functions
│   └── public/
│
└── README.md
```

---

## 🐛 Troubleshooting

### MongoDB Connection Error

```
Error: connect ECONNREFUSED
```

**Solution:** Make sure MongoDB is running

```bash
# On macOS/Linux
mongod

# On Windows (as service)
net start MongoDB
```

### Port Already in Use

```
Error: Port 5000 is already in use
```

**Solution:**

- Change PORT in server/.env to another port (e.g., 5001)
- Or kill the process using port 5000

### CORS Errors

```
Access to XMLHttpRequest has been blocked by CORS policy
```

**Solution:**

- Verify CLIENT_URL in server/.env matches your React app URL
- Restart the server after changing .env

### React App Won't Start

```
npm ERR! missing script: start
```

**Solution:**

- Make sure you're in the client folder
- Run `npm install` again

---

## 🔧 Common Commands

### Server Commands

```bash
npm start       # Start production server
npm run dev     # Start with auto-reload
npm run seed    # Seed database with sample data
```

### Client Commands

```bash
npm start       # Start development server
npm run build   # Create production build
npm test        # Run tests
```

---

## 📱 Features to Test

### Search & Filter

- Search: "Max", "Luna", "Golden"
- Species: Dog, Cat, Rabbit
- Age: 0-10 years
- Status: Available, Pending, Adopted

### Application Flow

1. User applies for a pet
2. Pet status changes to "pending"
3. Admin approves/rejects
4. If approved: pet becomes "adopted"
5. If rejected: pet returns to "available"

---

## 🎨 Responsive Design

Test the application on:

- Desktop (1920x1080)
- Tablet (768x1024)
- Mobile (375x667)

All pages are fully responsive!

---

## 📦 Technologies Used

**Backend:**

- Node.js & Express.js
- MongoDB & Mongoose
- JWT Authentication
- Bcrypt for password hashing

**Frontend:**

- React 18
- React Router v6
- Axios
- React Toastify
- React Icons

---

## 🌐 Deployment Tips

### Backend (Heroku/Railway)

1. Set environment variables
2. Connect to MongoDB Atlas
3. Deploy from Git

### Frontend (Vercel/Netlify)

1. Run `npm run build`
2. Deploy build folder
3. Set REACT_APP_API_URL

---

## 🆘 Need Help?

If you encounter any issues:

1. Check the console for errors
2. Verify all dependencies are installed
3. Ensure MongoDB is running
4. Check environment variables
5. Restart both servers

---

## ✨ What's Next?

Once everything is working, try:

- Creating your own pets
- Testing the full adoption workflow
- Customizing the design
- Adding new features

---

**Happy Coding! 🚀**

For detailed API documentation, check `API_DOCS.md`
