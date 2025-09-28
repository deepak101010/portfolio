import express, { Request, Response } from 'express';
import Message from '../models/Message';
import { contactLimiter } from '../middleware/rateLimiter';
import { validateContactMessage, handleValidationErrors } from '../middleware/validation';
import { protectAdmin } from '../middleware/auth';
import emailService from '../services/emailService';

const router = express.Router();

// POST /api/contact - Submit a new contact message
router.post(
  '/',
  contactLimiter,
  validateContactMessage,
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const { name, email, message } = req.body;
      
      // Create new message
      const newMessage = new Message({
        name,
        email,
        message,
      });
      
      await newMessage.save();
      
      console.log(`📧 New contact message from ${name} (${email})`);
      
      // Send email notifications
      const emailData = {
        name,
        email,
        message,
        timestamp: new Date(),
      };
      
      // Send notifications in the background (don't wait for completion)
      Promise.all([
        emailService.sendContactNotification(emailData),
        emailService.sendAutoReply(emailData),
      ]).catch((error) => {
        console.error('⚠️  Email notification failed:', error);
        // Don't fail the request if email fails
      });
      
      res.status(201).json({
        success: true,
        message: 'Your message has been sent successfully! I\'ll get back to you soon.',
        data: {
          id: newMessage.id,
          name: newMessage.name,
          createdAt: newMessage.createdAt,
        },
      });
      
    } catch (error) {
      console.error('❌ Error saving contact message:', error);
      
      res.status(500).json({
        success: false,
        message: 'Sorry, there was an error sending your message. Please try again later.',
      });
    }
  }
);

// GET /api/contact/messages - Get all contact messages (for admin use)
router.get('/messages', protectAdmin, async (req: Request, res: Response) => {
  try {
    console.log(`📊 Admin ${req.admin?.email} accessed messages`);
    
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;
    
    const messages = await Message.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .exec();
      
    const totalMessages = await Message.countDocuments();
    const totalPages = Math.ceil(totalMessages / limit);
    
    res.json({
      success: true,
      data: {
        messages,
        pagination: {
          page,
          totalPages,
          totalMessages,
          hasNext: page < totalPages,
          hasPrev: page > 1,
        },
      },
    });
    
  } catch (error) {
    console.error('❌ Error fetching messages:', error);
    
    res.status(500).json({
      success: false,
      message: 'Error fetching messages',
    });
  }
});

// GET /api/contact/stats - Get contact form statistics
router.get('/stats', protectAdmin, async (req: Request, res: Response) => {
  try {
    console.log(`📊 Admin ${req.admin?.email} accessed stats`);
    const totalMessages = await Message.countDocuments();
    
    const messagesThisMonth = await Message.countDocuments({
      createdAt: {
        $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
      },
    });
    
    const messagesThisWeek = await Message.countDocuments({
      createdAt: {
        $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      },
    });
    
    res.json({
      success: true,
      data: {
        totalMessages,
        messagesThisMonth,
        messagesThisWeek,
      },
    });
    
  } catch (error) {
    console.error('❌ Error fetching stats:', error);
    
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
    });
  }
});

export default router;