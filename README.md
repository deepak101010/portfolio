# 🚀 Deepak Keshri - Professional Portfolio

> A modern, responsive portfolio website built with React + TypeScript frontend and Node.js backend, featuring JWT authentication, email notifications, and a fully functional contact form.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-blue?style=for-the-badge)](https://your-portfolio-url.com)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github)](https://github.com/deepak101010/portfolio)

## ✨ Key Features

### 🛠️ Built With

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=json-web-tokens&logoColor=white)

## ✨ Features

- **🎨 Modern Design**: Clean, professional UI with smooth animations
- **📱 Responsive**: Works perfectly on desktop, tablet, and mobile devices  
- **🌙 Dark/Light Mode**: Built-in theme switching
- **📧 Contact Form**: Fully functional with email notifications
- **🔐 JWT Authentication**: Secure admin authentication system
- **📨 Email Integration**: Automated email notifications and auto-replies
- **🛡️ Security**: Rate limiting, input validation, and CORS protection
- **🎭 Smooth Animations**: Beautiful transitions with Framer Motion
- **📋 Admin Dashboard**: Protected routes for viewing contact messages
- **🚀 Production Ready**: Optimized for deployment and scaling

## 🏗️ Tech Stack

### Frontend
- **React.js 18** with TypeScript
- **TailwindCSS** for styling
- **Framer Motion** for animations
- **Axios** for API calls
- **Responsive Design** with mobile-first approach

### Backend
- **Node.js** with Express.js
- **TypeScript** for type safety
- **MongoDB** with Mongoose ODM
- **Express Rate Limit** for security
- **Express Validator** for input validation
- **Helmet** for security headers
- **CORS** for cross-origin requests

## 🚦 Quick Start

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/) (local installation or MongoDB Atlas)
- [Git](https://git-scm.com/)

### 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/deepak101010/portfolio-website.git
   cd portfolio-website
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### ⚙️ Configuration

1. **Backend Environment Variables**
   
   Create a `.env` file in the `backend` directory:
   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development

   # MongoDB Configuration
   MONGODB_URI=mongodb://localhost:27017/deepak-portfolio
   # For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/deepak-portfolio

   # CORS Configuration
   FRONTEND_URL=http://localhost:3000

   # Rate Limiting
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   CONTACT_RATE_LIMIT_WINDOW_MS=3600000
   CONTACT_RATE_LIMIT_MAX_REQUESTS=5
   ```

2. **Frontend Environment Variables**
   
   Create a `.env` file in the `frontend` directory:
   ```env
   # API Configuration
   REACT_APP_API_URL=http://localhost:5000/api
   ```

### 🚀 Running the Application

1. **Start MongoDB**
   - Local: Start your MongoDB service
   - Atlas: Ensure your cluster is running

2. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   The backend will run on `http://localhost:5000`

3. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm start
   ```
   The frontend will run on `http://localhost:3000`

4. **Visit the Application**
   
   Open your browser and navigate to `http://localhost:3000`

## 📁 Project Structure

```
deepak-portfolio/
├── README.md
├── frontend/                 # React TypeScript Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Experience.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Certifications.tsx
│   │   │   ├── Contact.tsx
│   │   │   └── Footer.tsx
│   │   ├── types/          # TypeScript type definitions
│   │   ├── utils/          # Utility functions and data
│   │   ├── App.tsx         # Main App component
│   │   └── index.tsx       # Entry point
│   ├── package.json
│   ├── tailwind.config.js
│   └── tsconfig.json
└── backend/                 # Node.js Express Backend
    ├── src/
    │   ├── config/         # Database configuration
    │   ├── models/         # Mongoose models
    │   ├── routes/         # API routes
    │   ├── middleware/     # Custom middleware
    │   └── index.ts        # Main server file
    ├── package.json
    └── tsconfig.json
```

## 🎯 API Endpoints

### Contact Form API

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/contact` | Submit a contact message |
| GET | `/api/contact/messages` | Get all messages (admin) |
| GET | `/api/contact/stats` | Get contact statistics |
| GET | `/api/health` | Health check |

### Example API Usage

**Submit Contact Message:**
```bash
curl -X POST http://localhost:5000/api/contact \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "message": "Hello! I would like to discuss a project."
  }'
```

## 🎨 Customization

### Personalizing Content

1. **Update Personal Information**
   
   Edit `frontend/src/utils/data.ts`:
   ```typescript
   export const personalInfo: PersonalInfo = {
     name: "Your Name",
     role: "Your Role",
     email: "your.email@example.com",
     phone: "+1234567890",
     location: "Your Location",
     github: "https://github.com/yourusername",
     linkedin: "https://linkedin.com/in/yourusername",
     bio: "Your bio description..."
   };
   ```

2. **Add Your Projects**
   
   Update the `projects` array in `frontend/src/utils/data.ts`

3. **Update Skills & Experience**
   
   Modify the `skills` and `experience` arrays in the same file

### Styling Customization

The project uses TailwindCSS for styling. You can:

1. **Update Colors**
   
   Modify `frontend/tailwind.config.js`:
   ```javascript
   theme: {
     extend: {
       colors: {
         primary: {
           // Your custom colors
         }
       }
     }
   }
   ```

2. **Add Custom Animations**
   
   Add new animations in the same config file

## 🚀 Deployment

### Frontend (Vercel)

1. **Build the frontend**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy to Vercel**
   - Connect your GitHub repository to Vercel
   - Set the build command to `npm run build`
   - Set the output directory to `build`
   - Add environment variables in Vercel dashboard

### Backend (Heroku/Railway/Render)

1. **Build the backend**
   ```bash
   cd backend
   npm run build
   ```

2. **Deploy to your preferred platform**
   - Set environment variables
   - Use `npm start` as the start command
   - Ensure MongoDB Atlas is configured for production

### MongoDB Atlas Setup

1. Create a MongoDB Atlas account
2. Create a new cluster
3. Add a database user
4. Whitelist your IP address
5. Get your connection string and update `MONGODB_URI`

## 🛠️ Available Scripts

### Frontend
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

### Backend
- `npm run dev` - Start development server with nodemon
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Start production server
- `npm run clean` - Clean build directory

## 🔧 Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `MONGODB_URI` - MongoDB connection string
- `FRONTEND_URL` - Frontend URL for CORS
- `RATE_LIMIT_WINDOW_MS` - Rate limit window
- `RATE_LIMIT_MAX_REQUESTS` - Max requests per window
- `CONTACT_RATE_LIMIT_WINDOW_MS` - Contact form rate limit window
- `CONTACT_RATE_LIMIT_MAX_REQUESTS` - Max contact submissions per window

### Frontend (.env)
- `REACT_APP_API_URL` - Backend API URL

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Deepak Keshri**
- 📧 Email: deepakkeshri263@gmail.com
- 🐙 GitHub: [@deepak101010](https://github.com/deepak101010)
- 💼 LinkedIn: [deepak-keshri-89b99213](https://linkedin.com/in/deepak-keshri-89b99213)
- 📱 Phone: +91 9322129567
- 📍 Location: Malad, Mumbai, India

## 🙏 Acknowledgments

- [React](https://reactjs.org/) for the amazing frontend framework
- [TailwindCSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) for beautiful animations
- [Express.js](https://expressjs.com/) for the web framework
- [MongoDB](https://www.mongodb.com/) for the database
- [TypeScript](https://www.typescriptlang.org/) for type safety

## 📊 Features Overview

- ✅ Responsive Design
- ✅ Dark Mode Support
- ✅ Smooth Animations
- ✅ Contact Form with Backend
- ✅ MongoDB Integration
- ✅ Rate Limiting & Security
- ✅ TypeScript Support
- ✅ SEO Optimized
- ✅ Performance Optimized
- ✅ Production Ready

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/deepak101010">Deepak Keshri</a>
</p>

<p align="center">
  <a href="#top">⬆️ Back to Top</a>
</p>