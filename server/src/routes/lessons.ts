import { Router } from 'express';
import { createLesson, updateLesson, deleteLesson } from '../modules/lessons/manage.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const router = Router();

router.post('/course/:courseId', authenticate, requireRole('instructor', 'admin'), createLesson);
router.patch('/:id', authenticate, requireRole('instructor', 'admin'), updateLesson);
router.delete('/:id', authenticate, requireRole('instructor', 'admin'), deleteLesson);

export default router;
