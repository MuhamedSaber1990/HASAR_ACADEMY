import { Router } from 'express';
import { register } from '../modules/auth/register.js';
import { login } from '../modules/auth/login.js';
import { logout } from '../modules/auth/logout.js';
import { me } from '../modules/auth/me.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/me', authenticate, me);

export default router;
