import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import Admin, { IAdmin } from '../models/Admin';

// Extend Request interface to include admin
declare global {
  namespace Express {
    interface Request {
      admin?: IAdmin;
    }
  }
}

export interface JWTPayload {
  id: string;
  email: string;
  role: string;
}

// Generate JWT token
export const generateToken = (admin: IAdmin): string => {
  const payload: JWTPayload = {
    id: (admin._id as any).toString(),
    email: admin.email,
    role: admin.role,
  };

  return jwt.sign(payload, process.env.JWT_SECRET!, {
    expiresIn: '7d', // Token expires in 7 days
  });
};

// Middleware to protect routes (require authentication)
export const protect = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    let token: string | undefined;

    // Check for token in Authorization header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.',
      });
      return;
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JWTPayload;

    // Find admin and attach to request
    const admin = await Admin.findById(decoded.id).select('-password');
    
    if (!admin) {
      res.status(401).json({
        success: false,
        message: 'Access denied. User not found.',
      });
      return;
    }

    req.admin = admin;
    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      res.status(401).json({
        success: false,
        message: 'Access denied. Invalid token.',
      });
      return;
    }

    if (error instanceof jwt.TokenExpiredError) {
      res.status(401).json({
        success: false,
        message: 'Access denied. Token expired.',
      });
      return;
    }

    console.error('Auth middleware error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during authentication.',
    });
  }
};

// Middleware to check admin role
export const adminOnly = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  if (!req.admin || req.admin.role !== 'admin') {
    res.status(403).json({
      success: false,
      message: 'Access denied. Admin privileges required.',
    });
    return;
  }

  next();
};

// Combined middleware: protect + adminOnly
export const protectAdmin = [protect, adminOnly];