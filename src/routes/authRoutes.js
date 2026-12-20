import { Router } from 'express';
import * as auth from '../controllers/authController.js';
import { validateRegister, validateLogin } from '../middlewares/validator.js';
import { authLimiter } from '../middlewares/rateLimiter.js';
import { authenticate } from '../middlewares/authMiddleware.js';

const router = Router();

router.post('/register', authLimiter, validateRegister, auth.register);
router.post('/login', authLimiter, validateLogin, auth.login);
router.get('/me', authenticate, auth.me);

export default router;
