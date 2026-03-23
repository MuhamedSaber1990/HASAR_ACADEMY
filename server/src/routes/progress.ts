import { Router } from 'express';
import { completeLesson, getCourseProgress } from '../modules/progress/track.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.post('/lesson/:lessonId/complete', authenticate, completeLesson);
router.get('/course/:courseId', authenticate, getCourseProgress);

export default router;
