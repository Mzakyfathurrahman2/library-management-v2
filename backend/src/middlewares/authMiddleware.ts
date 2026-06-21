import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AuthenticatedRequest } from '../controllers/authController.js';

/**
 * Middleware to authenticate requests using JWT Bearer token in headers.
 */
export const authenticateJWT = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    res.status(401).json({ error: 'Access token is required. Authorization header missing.' });
    return;
  }

  // Expect Format: "Bearer <token>"
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    res.status(401).json({ error: 'Token format is invalid. Use "Bearer <token>"' });
    return;
  }

  const token = parts[1];
  const secret = process.env.JWT_SECRET || 'fallback-secret-key';

  try {
    const decoded = jwt.verify(token, secret) as {
      id: string;
      name: string;
      email: string;
      role: string;
    };

    // Attach decoded user payload to request
    req.user = decoded;
    next();
  } catch (error) {
    console.error('[authMiddleware]: Token verification error:', error);
    res.status(401).json({ error: 'Access token is invalid or has expired.' });
  }
};

/**
 * Middleware to enforce role-based access control rules.
 */
export const requireRole = (allowedRoles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ error: 'Authentication is required.' });
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      res.status(403).json({ error: `Forbidden. Access requires one of the roles: [${allowedRoles.join(', ')}]` });
      return;
    }

    next();
  };
};
