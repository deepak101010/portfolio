# 🚀 Deepak Keshri Portfolio - Backend API

A professional Node.js backend API for the portfolio website with advanced email functionality, MongoDB integration, and security features.

## ✨ Features

- **📧 Professional Email Service** - Nodemailer integration with beautiful HTML templates
- **🗄️ MongoDB Integration** - Contact form data storage with Mongoose ODM
- **🛡️ Security Features** - Rate limiting, input validation, CORS protection
- **🔧 TypeScript Support** - Full type safety and modern ES features
- **📊 Contact Analytics** - Message statistics and admin endpoints
- **🌐 CORS Configured** - Ready for frontend integration
- **⚡ Performance Optimized** - Efficient middleware and error handling

## 📋 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Setup
```bash
# Copy the example environment file
cp .env.example .env

# Edit .env with your settings
# See EMAIL_SETUP_GUIDE.md for detailed email configuration
```

### 3. Configure Database
```bash
# Local MongoDB
MONGODB_URI=mongodb://localhost:27017/deepak-portfolio

# Or MongoDB Atlas (recommended for production)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/deepak-portfolio
```

### 4. Configure Email (Optional but Recommended)
```bash
# Gmail setup (recommended)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your.email@gmail.com
SMTP_PASS=your-app-password

FROM_EMAIL=noreply@deepakkeshri.com
TO_EMAIL=deepakkeshri263@gmail.com
```

### 5. Start Development Server
```bash
npm run dev
```

Your API will be running at `http://localhost:5000`

## 📧 Email Service Setup

The portfolio includes a professional email service for contact form notifications.

### Quick Gmail Setup:
1. **Enable 2-Step Verification** in your Google Account
2. **Generate App Password**: Google Account → Security → App passwords
3. **Configure Environment Variables**:
   ```env
   SMTP_USER=your.email@gmail.com
   SMTP_PASS=your-16-character-app-password
   TO_EMAIL=deepakkeshri263@gmail.com
   ```

### Test Email Service:
```bash
npm run test:email
```

📖 **For detailed setup instructions, see [EMAIL_SETUP_GUIDE.md](EMAIL_SETUP_GUIDE.md)**

## 🛠️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build TypeScript to JavaScript |
| `npm start` | Start production server |
| `npm run test:email` | Test email service configuration |
| `npm run clean` | Clean build directory |

## 📚 API Endpoints

### Contact Form
```bash
POST /api/contact
```
**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com", 
  "message": "Hello, I'd like to discuss a project..."
}
```

**Features:**
- ✅ Input validation and sanitization
- ✅ Rate limiting (5 requests per hour per IP)
- ✅ Auto-reply email to sender
- ✅ Notification email to you
- ✅ MongoDB storage

### Admin Endpoints

#### Get All Messages
```bash
GET /api/contact/messages?page=1&limit=10
```

#### Get Statistics
```bash
GET /api/contact/stats
```

#### Health Check
```bash
GET /api/health
```

## 🏗️ Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.ts          # MongoDB connection
│   ├── middleware/
│   │   ├── rateLimiter.ts       # API rate limiting
│   │   └── validation.ts        # Input validation
│   ├── models/
│   │   └── Message.ts           # Contact message schema
│   ├── routes/
│   │   └── contact.ts           # Contact form endpoints
│   ├── services/
│   │   └── emailService.ts      # Professional email service
│   ├── scripts/
│   │   └── testEmail.ts         # Email testing script
│   └── index.ts                 # Main server file
├── dist/                        # Compiled JavaScript (auto-generated)
├── .env.example                 # Environment variables template
├── EMAIL_SETUP_GUIDE.md         # Detailed email configuration
└── README.md                    # This file
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment mode | `development` |
| `MONGODB_URI` | MongoDB connection string | Required |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:3000` |
| `SMTP_HOST` | Email server host | `smtp.gmail.com` |
| `SMTP_PORT` | Email server port | `587` |
| `SMTP_USER` | Email username | Required for email |
| `SMTP_PASS` | Email password/app password | Required for email |
| `FROM_EMAIL` | From address for emails | `noreply@deepakkeshri.com` |
| `TO_EMAIL` | Your email for notifications | `deepakkeshri263@gmail.com` |

### Email Providers

The email service supports multiple providers:

- **Gmail** (Recommended) - Uses App Passwords
- **Outlook/Hotmail** - Standard authentication
- **Yahoo Mail** - App Password required
- **Custom SMTP** - Any SMTP server

## 🛡️ Security Features

- **Rate Limiting**: Prevents spam and abuse
- **Input Validation**: Sanitizes all form inputs  
- **CORS Protection**: Configured for your frontend domain
- **Helmet**: Adds security headers
- **Environment Variables**: Sensitive data protection
- **Error Handling**: Graceful error responses

## 🚀 Deployment

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

### Environment Variables for Production
Set these in your hosting platform (Render, Heroku, Railway, etc.):

```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://...
SMTP_USER=your.email@gmail.com
SMTP_PASS=your-app-password
FROM_EMAIL=noreply@deepakkeshri.com
TO_EMAIL=deepakkeshri263@gmail.com
FRONTEND_URL=https://your-portfolio-domain.com
```

## 📊 Email Templates

The email service includes beautiful, responsive HTML templates:

### Contact Notification (sent to you):
- Professional branding with your colors
- Contact information display
- Message content with formatting
- Direct reply functionality
- Portfolio link and social media

### Auto-Reply (sent to visitor):
- Personalized thank you message
- Response time expectations
- Social media links
- Professional signature
- Call-to-action buttons

## 🐛 Troubleshooting

### Common Issues

**Email Service Not Working:**
1. Check environment variables are set correctly
2. Verify Gmail App Password (not regular password)
3. Test with: `npm run test:email`

**Database Connection Failed:**
1. Verify MongoDB is running locally, or
2. Check MongoDB Atlas connection string
3. Ensure network access is configured (Atlas)

**CORS Errors:**
1. Update `FRONTEND_URL` in environment variables
2. Check if frontend is running on expected port

### Debug Mode
Enable detailed logging:
```env
LOG_LEVEL=debug
```

## 🔍 Testing

### Test Email Service
```bash
npm run test:email
```

### Test API Endpoints
```bash
# Portfolio check
curl http://localhost:5000/api/portfolio

# Contact form
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Hello!"}'
```

## 📞 Support

For setup help or issues:

1. **Check the logs** - Terminal output shows detailed error messages
2. **Verify environment variables** - All required variables are set
3. **Test email service** - Use `npm run test:email`
4. **Check database connection** - MongoDB URI is correct

## 📈 Performance & Monitoring

- **Response Time**: Typically < 100ms for API endpoints
- **Email Delivery**: Usually within 5-30 seconds
- **Rate Limits**: 100 requests/hour general, 5 requests/hour for contact form
- **Database**: Indexed queries for optimal performance

## 🎨 Customization

### Modify Email Templates
Edit `src/services/emailService.ts`:
- Update colors and branding
- Modify email content and structure
- Add additional email types

### Add New Endpoints
Create new route files in `src/routes/` and register in `src/index.ts`

### Database Schema
Modify `src/models/Message.ts` to add new fields to contact form

---

## 🌟 Features Highlights

✅ **Professional Email Service** with beautiful HTML templates  
✅ **MongoDB Integration** with Mongoose ODM  
✅ **TypeScript** for type safety  
✅ **Rate Limiting** and security features  
✅ **Input Validation** and sanitization  
✅ **Error Handling** with proper status codes  
✅ **CORS Configuration** for frontend integration  
✅ **Environment-based Configuration** for different deployment environments  

Your backend API is now ready to handle contact form submissions with professional email notifications! 🎉