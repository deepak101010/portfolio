# 📧 Email Service Setup Guide

This guide will help you set up professional email functionality for your portfolio contact form using Nodemailer.

## 🚀 Features

- **Professional Email Templates**: Beautiful HTML emails with your branding
- **Dual Notifications**: Get notified when someone contacts you + send auto-reply
- **Multiple Provider Support**: Gmail, Outlook, Yahoo, or custom SMTP
- **Secure Configuration**: Uses environment variables for sensitive data
- **Error Handling**: Graceful fallbacks if email service fails
- **Rate Limiting**: Prevents spam and abuse

## 📋 Quick Setup (Recommended: Gmail)

### Step 1: Enable App Passwords in Gmail

1. **Go to Google Account Settings**
   - Visit: https://myaccount.google.com/
   - Click on "Security" in the left sidebar

2. **Enable 2-Step Verification** (if not already enabled)
   - Under "How you sign in to Google"
   - Click "2-Step Verification"
   - Follow the setup process

3. **Generate App Password**
   - Still in Security settings
   - Under "2-Step Verification", click "App passwords"
   - Select "Mail" as the app and "Other" for device
   - Name it "Portfolio Website"
   - **Copy the 16-character password** - you'll need this!

### Step 2: Configure Environment Variables

Create a `.env` file in your backend directory:

```bash
# Copy .env.example to .env
cp .env.example .env
```

Edit the `.env` file with your settings:

```env
# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your.email@gmail.com
SMTP_PASS=your-16-character-app-password

# Email Addresses
FROM_EMAIL=noreply@deepakkeshri.com
TO_EMAIL=deepakkeshri263@gmail.com
```

### Step 3: Test the Setup

Run your backend server:
```bash
npm run dev
```

You should see:
```
✅ Email service is ready to send emails
```

If you see a warning instead, check your credentials.

## 🔧 Alternative Email Providers

### Microsoft Outlook/Hotmail

```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your.email@outlook.com
SMTP_PASS=your-password
```

### Yahoo Mail

1. Enable "Less secure app access" in Yahoo settings
2. Or generate an App Password (recommended)

```env
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your.email@yahoo.com
SMTP_PASS=your-app-password
```

### Custom SMTP (e.g., cPanel, business email)

```env
SMTP_HOST=mail.your-domain.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=contact@your-domain.com
SMTP_PASS=your-password
```

## 📧 What Emails Are Sent?

### 1. Notification Email (to you)
- **When**: Someone submits the contact form
- **Subject**: "🔔 New Contact Form Submission from [Name]"
- **Content**: Contact details and message
- **Action**: You can reply directly to respond

### 2. Auto-reply Email (to visitor)
- **When**: Someone submits the contact form
- **Subject**: "Thank you for contacting me! 🚀"
- **Content**: Professional acknowledgment and your social links
- **Purpose**: Improves user experience and professionalism

## 🛡️ Security Features

- **App Passwords**: No need to use your main email password
- **TLS Encryption**: All emails sent securely
- **Rate Limiting**: Prevents spam (5 emails per hour per IP)
- **Input Validation**: Sanitizes all form inputs
- **Error Handling**: Won't crash if email service is down

## 🐛 Troubleshooting

### "Email service verification failed"

1. **Check Credentials**
   ```bash
   # Verify in .env file
   SMTP_USER=your-correct-email@gmail.com
   SMTP_PASS=your-app-password-no-spaces
   ```

2. **Gmail Issues**
   - Make sure 2-Step Verification is enabled
   - Use App Password, not your regular password
   - App password should be 16 characters, no spaces

3. **Firewall Issues**
   - Some corporate networks block SMTP
   - Try port 465 with `SMTP_SECURE=true`

### "Authentication failed"

- Double-check your email and app password
- Regenerate the app password if needed
- Make sure there are no extra spaces in the `.env` file

### "Network timeout"

- Check your internet connection
- Verify SMTP host and port settings
- Try different port (465 for secure, 587 for TLS)

## 🧪 Testing the Email System

### Method 1: Use the Contact Form
1. Start your frontend and backend
2. Fill out the contact form
3. Check both your email and the visitor's email

### Method 2: Direct API Test
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "message": "This is a test message"
  }'
```

## 🚀 Production Deployment

### Environment Variables
Set these in your hosting platform (Render, Heroku, Vercel, etc.):

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your.email@gmail.com
SMTP_PASS=your-app-password
FROM_EMAIL=noreply@deepakkeshri.com
TO_EMAIL=deepakkeshri263@gmail.com
NODE_ENV=production
```

### Important Notes
- Never commit `.env` files to Git
- Use your hosting platform's environment variable settings
- Test email functionality in production environment
- Monitor email delivery rates

## 📱 Email Templates

The system includes beautiful, responsive HTML email templates:

- **Professional styling** with your brand colors
- **Mobile-responsive** design
- **Dark/light mode** compatible
- **Social media links** included
- **Clear call-to-action** buttons

## 🎨 Customization

### Modify Email Templates
Edit `src/services/emailService.ts`:
- `generateContactNotificationTemplate()` - Email sent to you
- `generateAutoReplyTemplate()` - Email sent to visitor

### Change Email Styling
- Update CSS in the template strings
- Modify colors, fonts, and layout
- Add your logo or branding elements

### Add More Email Types
Extend the `EmailService` class to add:
- Newsletter subscriptions
- Project inquiry forms
- Custom notifications

## 📞 Support

If you need help setting up the email service:

1. **Check the logs** in your terminal for error messages
2. **Verify environment variables** are correctly set
3. **Test with different email providers** if one fails
4. **Check your hosting platform** documentation for environment variables

## 🔥 Advanced Features

### Email Analytics
Track email opens, clicks, and delivery rates with services like:
- SendGrid
- Mailgun  
- Amazon SES

### Templates Engine
Use a template engine like Handlebars for dynamic content:
```javascript
import handlebars from 'handlebars';
const template = handlebars.compile(emailTemplate);
const html = template({ name, email, message });
```

### Queue System
For high-traffic sites, implement email queues:
```javascript
import Bull from 'bull';
const emailQueue = new Bull('email queue');
```

---

🎉 **That's it!** Your portfolio now has professional email functionality. Visitors will receive immediate confirmation, and you'll get instant notifications of new inquiries.