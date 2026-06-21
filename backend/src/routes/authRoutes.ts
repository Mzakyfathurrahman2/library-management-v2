import { Router } from 'express';
import { register, login, getMe } from '../controllers/authController.js';
import { authenticateJWT, requireRole } from '../middlewares/authMiddleware.js';

const router = Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes
router.get('/me', authenticateJWT, getMe);

// Admin / Librarian test route
router.get('/librarian-only', authenticateJWT, requireRole(['librarian']), (req, res) => {
  res.json({ message: 'Welcome Librarian!' });
});

export default router;
