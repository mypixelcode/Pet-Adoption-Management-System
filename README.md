# Pet Adoption Management System

A full-stack MERN (MongoDB, Express.js, React, Node.js) application for managing pet adoptions. Users can browse pets, apply for adoption, and track their applications. Admins can manage pets and process adoption requests.

## Features

### Visitor Features

- Browse available pets with beautiful card layouts
- Search pets by name or breed
- Filter pets by species, breed, age, and status
- View detailed pet information
- Pagination for easy navigation

### User Features

- User registration and authentication
- Apply for pet adoption with detailed forms
- View and track adoption application status
- Receive admin feedback on applications

### Admin Features

- Complete pet management (Add, Edit, Delete)
- Dashboard with statistics overview
- Review and process adoption applications
- Approve or reject applications with notes
- Automatic pet status updates

## Technology Stack

### Backend

- **Node.js & Express.js** - Server framework
- **MongoDB & Mongoose** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Multer** - File upload handling
- **express-validator** - Input validation

### Frontend

- **React 18** - UI framework
- **React Router v6** - Navigation
- **Axios** - HTTP client
- **React Toastify** - Notifications
- **React Icons** - Icon library

## Project Structure

```
pet-adoption-system/
├── server/
│   ├── config/
│   │   └── database.js           # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   ├── petController.js      # Pet CRUD operations
│   │   └── applicationController.js  # Application handling
│   ├── middleware/
│   │   ├── auth.js               # JWT authentication
│   │   ├── errorHandler.js       # Error handling
│   │   └── upload.js             # File upload
│   ├── models/
│   │   ├── User.js               # User schema
│   │   ├── Pet.js                # Pet schema
│   │   └── Application.js        # Application schema
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints
│   │   ├── petRoutes.js          # Pet endpoints
│   │   └── applicationRoutes.js  # Application endpoints
│   ├── utils/
│   │   └── generateToken.js      # JWT token generator
│   ├── .env.example
│   ├── package.json
│   └── server.js                 # Entry point
│
├── client/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js & .css
│   │   │   ├── Footer.js & .css
│   │   │   ├── PetCard.js & .css
│   │   │   └── PrivateRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js    # Authentication state
│   │   ├── pages/
│   │   │   ├── Home.js & .css
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Auth.css
│   │   │   ├── PetDetails.js & .css
│   │   │   ├── MyApplications.js & .css
│   │   │   └── Admin/
│   │   │       ├── AdminDashboard.js & .css
│   │   │       ├── AdminPets.js & .css
│   │   │       └── AdminApplications.js & .css
│   │   ├── utils/
│   │   │   └── axios.js          # Axios configuration
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── .env.example
│   └── package.json
```

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to server directory:

```bash
cd server
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file from `.env.example`:

```bash
cp .env.example .env
```

4. Configure your `.env` file:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pet-adoption
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

5. Start the server:

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory:

```bash
cd client
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file from `.env.example`:

```bash
cp .env.example .env
```

4. Configure your `.env` file:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

5. Start the application:

```bash
npm start
```

Application will open at `http://localhost:3000`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (Protected)
- `PUT /api/auth/profile` - Update profile (Protected)

### Pets

- `GET /api/pets` - Get all pets (with filters & pagination)
- `GET /api/pets/:id` - Get single pet
- `POST /api/pets` - Create pet (Admin only)
- `PUT /api/pets/:id` - Update pet (Admin only)
- `DELETE /api/pets/:id` - Delete pet (Admin only)
- `PATCH /api/pets/:id/status` - Update pet status (Admin only)

### Applications

- `POST /api/applications` - Submit adoption application (User)
- `GET /api/applications/my-applications` - Get user's applications (User)
- `GET /api/applications/all` - Get all applications (Admin)
- `GET /api/applications/:id` - Get application details
- `PATCH /api/applications/:id/status` - Update application status (Admin)
- `DELETE /api/applications/:id` - Delete application

## Default Admin Account

To create an admin account, you need to manually set the role in MongoDB:

1. Register a normal user account
2. Connect to MongoDB:

```bash
mongosh
use pet-adoption
```

3. Update user role to admin:

```javascript
db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } });
```

## Key Features Explained

### Authentication & Authorization

- JWT-based authentication
- Role-based access control (User & Admin)
- Protected routes on both frontend and backend
- Automatic token refresh handling

### Search & Filter

- Real-time search by pet name or breed
- Multiple filters (species, age range, status)
- Pagination for large datasets
- Clean and intuitive UI

### Application Workflow

1. User browses pets
2. User applies with detailed form
3. Pet status changes to "pending"
4. Admin reviews application
5. Admin approves/rejects with notes
6. If approved: pet marked as "adopted", other applications rejected
7. If rejected: pet becomes available if no other pending applications

### Image Handling

- Support for image URLs
- Placeholder images for pets without photos
- Multer setup for future file uploads
- Responsive image display

## Development Notes

### Code Quality

- Clean, readable code with proper comments
- Consistent naming conventions
- Modular structure for easy maintenance
- Error handling throughout the application

### Security

- Passwords hashed with bcryptjs
- JWT tokens for authentication
- Protected API endpoints
- Input validation and sanitization
- CORS configured properly

### User Experience

- Responsive design for all devices
- Loading states and error messages
- Toast notifications for user actions
- Smooth animations and transitions
- Intuitive navigation

## Deployment

### Backend Deployment (Example: Heroku/Railway)

1. Set environment variables on hosting platform
2. Ensure MongoDB connection string is correct
3. Deploy using Git or platform CLI

### Frontend Deployment (Example: Vercel/Netlify)

1. Build the production version:

```bash
npm run build
```

2. Deploy the `build` folder
3. Set environment variables for API URL

### Database Deployment

- Use MongoDB Atlas for cloud database
- Update MONGODB_URI in environment variables
- Whitelist deployment server IPs

## Testing

### Manual Testing Checklist

- [ ] User registration and login
- [ ] Browse and search pets
- [ ] Filter pets by various criteria
- [ ] View pet details
- [ ] Submit adoption application
- [ ] View application status
- [ ] Admin: Add/Edit/Delete pets
- [ ] Admin: Approve/Reject applications
- [ ] Responsive design on mobile devices

## Common Issues & Solutions

### MongoDB Connection Error

- Ensure MongoDB is running locally
- Check connection string in `.env`
- Verify network access if using Atlas

### CORS Errors

- Verify CLIENT_URL in server `.env`
- Check REACT_APP_API_URL in client `.env`
- Ensure ports match between frontend and backend

### JWT Token Issues

- Clear localStorage and login again
- Check JWT_SECRET is set properly
- Verify token expiration settings

## Future Enhancements

- Email notifications for application status
- File upload for pet images (Cloudinary integration)
- Advanced pet matching algorithm
- User reviews and ratings
- Pet favorites/wishlist
- Admin analytics dashboard
- Multi-language support
- Pet adoption history tracking

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or contributions, please open an issue in the repository.

---

**Made with ❤️ for pets and their future families**
