# 🚀 Quick Start - Pet Adoption System

## ⚡ Fast Setup (5 minutes)

### Step 1: Install Dependencies

Open TWO terminal windows:

**Terminal 1 - Backend:**

```bash
cd server
npm install
```

**Terminal 2 - Frontend:**

```bash
cd client
npm install
```

### Step 2: Ensure MongoDB is Running

**Check if MongoDB is running:**

```bash
# macOS/Linux
mongod --version

# Windows
mongo --version
```

**If not installed, install MongoDB:**

- **macOS**: `brew install mongodb-community`
- **Windows**: Download from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
- **Linux**: Follow [MongoDB Installation Guide](https://docs.mongodb.com/manual/administration/install-on-linux/)

**Start MongoDB:**

```bash
# macOS/Linux
mongod

# Windows (usually runs as service automatically)
net start MongoDB
```

### Step 3: Seed the Database

**In Terminal 1 (server):**

```bash
npm run seed
```

You should see:

```
✅ Database seeded successfully!

📝 Login credentials:
Admin: admin@petadopt.com / admin123
User: john@example.com / password123
```

### Step 4: Start the Servers

**Terminal 1 (Backend - keep this running):**

```bash
npm run dev
```

**Terminal 2 (Frontend - keep this running):**

```bash
npm start
```

### Step 5: Open the Application

The React app should automatically open at:
**http://localhost:3000**

If not, manually open your browser and go to that URL.

---

## 🎯 Test the Application

### 1. As a Visitor (No Login Required)

- ✅ Browse available pets on the home page
- ✅ Use the search bar to find "Max"
- ✅ Click "Filters" and select "Dog" species
- ✅ Click on any pet card to view details
- ✅ Navigate through pages using pagination

### 2. As a Regular User

1. Click "Sign Up" and create a new account, OR
2. Use test credentials: **john@example.com** / **password123**
3. Browse pets and click "View Details" on any pet
4. Click "Apply for Adoption" button
5. Fill out the adoption form and submit
6. Click "My Applications" to see your application status

### 3. As an Admin

1. Click "Logout" (if logged in)
2. Login with: **admin@petadopt.com** / **admin123**
3. Click "Dashboard" to see statistics
4. Click "Manage Pets" to add/edit/delete pets
5. Click "Applications" to review and approve/reject applications

---

## 📱 Responsive Testing

Test on different screen sizes:

- Desktop: 1920x1080
- Tablet: 768x1024
- Mobile: 375x667

Use Chrome DevTools (F12) > Device Toolbar to switch between devices.

---

## 🐛 Troubleshooting

### Issue: "MongoDB connection failed"

**Solution:**

```bash
# Check if MongoDB is running
# macOS/Linux:
ps aux | grep mongod

# Windows:
tasklist | findstr mongod

# If not running, start it:
mongod
```

### Issue: "Port 5000 already in use"

**Solution:**

```bash
# Option 1: Kill the process
# macOS/Linux:
lsof -ti:5000 | xargs kill -9

# Windows:
netstat -ano | findstr :5000
taskkill /PID [PID_NUMBER] /F

# Option 2: Change port in server/.env
PORT=5001
```

### Issue: "npm install fails"

**Solution:**

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and try again
rm -rf node_modules
npm install
```

---

## ✅ Verification Checklist

After setup, verify these are working:

**Backend (http://localhost:5000):**

- [ ] Server starts without errors
- [ ] MongoDB connected successfully
- [ ] Health check endpoint: `http://localhost:5000/api/health`

**Frontend (http://localhost:3000):**

- [ ] Application loads in browser
- [ ] No console errors (F12 > Console)
- [ ] Pets are displayed on home page
- [ ] Images are loading

---

## 🎉 You're All Set!

If everything is working:

1. Browse some pets 🐕
2. Try the search and filters 🔍
3. Create an account and apply for a pet 📝
4. Login as admin and manage applications 👑

---

## 📚 Next Steps

- Read [README.md](README.md) for detailed documentation
- Check [API_DOCS.md](API_DOCS.md) for API endpoints
- Review [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) to deploy online
- Explore the code and customize!

---

## 🆘 Still Having Issues?

1. Check all terminal windows for error messages
2. Verify MongoDB is running: `mongod --version`
3. Ensure ports 3000 and 5000 are available
4. Check `.env` files are created in both client and server folders
5. Try restarting both servers

---

**Happy Coding! 🚀**
