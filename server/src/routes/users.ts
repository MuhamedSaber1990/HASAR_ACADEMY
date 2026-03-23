import { Router } from 'express';
import { getProfile } from '../modules/users/getProfile.js';
import { updateProfile } from '../modules/users/updateProfile.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.get('/:id', authenticate, getProfile);
router.patch('/:id', authenticate, updateProfile);

export default router;
