import nodemailer from 'nodemailer';

export interface EmailConfig {
  host: string;
  port: number;
  secure: boolean;
  auth: {
    user: string;
    pass: string;
  };
}

export interface ContactEmailData {
  name: string;
  email: string;
  message: string;
  timestamp: Date;
}

class EmailService {
  private transporter!: nodemailer.Transporter;
  private fromEmail: string;
  private toEmail: string;

  constructor() {
    this.fromEmail = process.env.FROM_EMAIL || 'noreply@deepakkeshri.com';
    this.toEmail = process.env.TO_EMAIL || 'deepakkeshri263@gmail.com';
    this.initializeTransporter();
  }

  private initializeTransporter() {
    // Gmail configuration (you can change this for other providers)
    const emailConfig: EmailConfig = {
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER || process.env.FROM_EMAIL || '',
        pass: process.env.SMTP_PASS || '', // App password for Gmail
      },
    };

    // Create transporter
    this.transporter = nodemailer.createTransport({
      host: emailConfig.host,
      port: emailConfig.port,
      secure: emailConfig.secure,
      auth: emailConfig.auth,
      tls: {
        // Don't fail on invalid certs for development
        rejectUnauthorized: process.env.NODE_ENV === 'production',
      },
    });

    // Verify transporter configuration
    this.verifyConnection();
  }

  private async verifyConnection(): Promise<void> {
    try {
      if (process.env.SMTP_USER && process.env.SMTP_PASS && process.env.SMTP_PASS !== 'your-new-16-character-app-password-here') {
        await this.transporter.verify();
        console.log('✅ Email service is ready to send emails');
      } else {
        console.log('⚠️ Email credentials not configured');
      }
    } catch (error) {
      console.error('❌ Email service verification failed:', error instanceof Error ? error.message : 'Unknown error');
    }
  }

  // Send notification to you when someone contacts you
  public async sendContactNotification(data: ContactEmailData): Promise<boolean> {
    try {
      if (!process.env.SMTP_USER || !process.env.SMTP_PASS || process.env.SMTP_PASS === 'your-new-16-character-app-password-here') {
        console.log('⚠️ Email service disabled - SMTP credentials not configured');
        return false;
      }

      const mailOptions = {
        from: `"Portfolio Contact Form" <${this.fromEmail}>`,
        to: this.toEmail,
        subject: `🔔 New Contact Form Submission from ${data.name}`,
        html: this.generateContactNotificationTemplate(data),
        text: this.generateContactNotificationText(data),
      };

      const info = await this.transporter.sendMail(mailOptions);
      console.log('✅ Contact notification sent successfully:', info.messageId);
      return true;
    } catch (error) {
      console.error('❌ Failed to send contact notification:', error instanceof Error ? error.message : 'Unknown error');
      return false;
    }
  }

  // Send auto-reply to the person who contacted you
  public async sendAutoReply(data: ContactEmailData): Promise<boolean> {
    try {
      if (!process.env.SMTP_USER || !process.env.SMTP_PASS || process.env.SMTP_PASS === 'your-new-16-character-app-password-here') {
        return false;
      }

      const mailOptions = {
        from: `"Deepak Keshri" <${this.fromEmail}>`,
        to: data.email,
        subject: 'Thank you for contacting me! 🚀',
        html: this.generateAutoReplyTemplate(data),
        text: this.generateAutoReplyText(data),
      };

      const info = await this.transporter.sendMail(mailOptions);
      console.log('✅ Auto-reply sent successfully:', info.messageId);
      return true;
    } catch (error) {
      console.error('❌ Failed to send auto-reply:', error instanceof Error ? error.message : 'Unknown error');
      return false;
    }
  }

  private generateContactNotificationTemplate(data: ContactEmailData): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Contact Form Submission</title>
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; background-color: #f4f4f4; }
          .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
          .header { background: linear-gradient(135deg, #0ea5e9, #3b82f6); color: white; padding: 30px; text-align: center; }
          .content { padding: 30px; }
          .info-card { background-color: #f8fafc; border-left: 4px solid #0ea5e9; padding: 20px; margin: 20px 0; border-radius: 5px; }
          .message-content { background-color: #f1f5f9; padding: 20px; border-radius: 8px; margin: 15px 0; border: 1px solid #e2e8f0; }
          .footer { background-color: #1e293b; color: white; padding: 20px; text-align: center; font-size: 14px; }
          .timestamp { color: #64748b; font-size: 14px; }
          .highlight { color: #0ea5e9; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🔔 New Contact Form Submission</h1>
            <p>Someone reached out through your portfolio website!</p>
          </div>
          
          <div class="content">
            <div class="info-card">
              <h3>Contact Information</h3>
              <p><strong>Name:</strong> <span class="highlight">${data.name}</span></p>
              <p><strong>Email:</strong> <span class="highlight">${data.email}</span></p>
              <p class="timestamp"><strong>Submitted:</strong> ${data.timestamp.toLocaleString()}</p>
            </div>
            
            <div class="message-content">
              <h3>Message:</h3>
              <p>${data.message.replace(/\n/g, '<br>')}</p>
            </div>
            
            <div style="margin-top: 30px; padding: 20px; background-color: #ecfdf5; border-radius: 8px; border: 1px solid #10b981;">
              <p style="margin: 0; color: #065f46;">
                <strong>💡 Quick Action:</strong> Reply directly to this email to respond to ${data.name}!
              </p>
            </div>
          </div>
          
          <div class="footer">
            <p>This notification was sent from your portfolio contact form.</p>
            <p>Portfolio: <a href="https://deepakkeshri.com" style="color: #60a5fa;">deepakkeshri.com</a></p>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  private generateAutoReplyTemplate(data: ContactEmailData): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Thank you for contacting me!</title>
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; background-color: #f4f4f4; }
          .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
          .header { background: linear-gradient(135deg, #0ea5e9, #3b82f6); color: white; padding: 30px; text-align: center; }
          .content { padding: 30px; }
          .highlight-box { background-color: #f0f9ff; border: 2px solid #0ea5e9; border-radius: 10px; padding: 20px; margin: 20px 0; text-align: center; }
          .social-links { display: flex; justify-content: center; gap: 15px; margin: 20px 0; }
          .social-link { display: inline-block; padding: 10px 20px; background-color: #0ea5e9; color: white; text-decoration: none; border-radius: 5px; }
          .footer { background-color: #1e293b; color: white; padding: 20px; text-align: center; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🚀 Thank you, ${data.name}!</h1>
            <p>I've received your message and appreciate you reaching out.</p>
          </div>
          
          <div class="content">
            <div class="highlight-box">
              <h2>✅ Message Received</h2>
              <p>Your message has been successfully delivered! I typically respond within <strong>24-48 hours</strong> during business days.</p>
            </div>
            
            <h3>What happens next?</h3>
            <ul>
              <li>📬 I'll review your message carefully</li>
              <li>💭 If needed, I'll prepare a thoughtful response</li>
              <li>📧 You'll hear back from me soon via email</li>
            </ul>
            
            <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3>🔗 Connect with me:</h3>
              <div class="social-links">
                <a href="https://linkedin.com/in/deepak-keshri-89b99213" class="social-link">LinkedIn</a>
                <a href="https://github.com/deepak101010" class="social-link">GitHub</a>
                <a href="mailto:deepakkeshri263@gmail.com" class="social-link">Email</a>
              </div>
            </div>
            
            <p><strong>Best regards,</strong><br>
            <span style="color: #0ea5e9; font-size: 18px; font-weight: bold;">Deepak Keshri</span><br>
            <em>Full Stack Developer</em></p>
          </div>
          
          <div class="footer">
            <p>This is an automated response. Please do not reply to this email directly.</p>
            <p>Visit my portfolio: <a href="https://deepakkeshri.com" style="color: #60a5fa;">deepakkeshri.com</a></p>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  private generateContactNotificationText(data: ContactEmailData): string {
    return `
New Contact Form Submission

From: ${data.name}
Email: ${data.email}
Submitted: ${data.timestamp.toLocaleString()}

Message:
${data.message}

---
Reply directly to this email to respond to ${data.name}.
Portfolio: https://deepakkeshri.com
    `;
  }

  private generateAutoReplyText(data: ContactEmailData): string {
    return `
Thank you, ${data.name}!

I've received your message and appreciate you reaching out. Your message has been successfully delivered!

I typically respond within 24-48 hours during business days.

What happens next?
- I'll review your message carefully
- If needed, I'll prepare a thoughtful response  
- You'll hear back from me soon via email

Connect with me:
- LinkedIn: https://linkedin.com/in/deepak-keshri-89b99213
- GitHub: https://github.com/deepak101010
- Email: deepakkeshri263@gmail.com

Best regards,
Deepak Keshri
Full Stack Developer

---
This is an automated response. Please do not reply to this email directly.
Visit my portfolio: https://deepakkeshri.com
    `;
  }
}

export default new EmailService();