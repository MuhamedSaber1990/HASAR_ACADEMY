import { Router } from 'express';
import { enroll, myCourses } from '../modules/enrollments/manage.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.post('/course/:courseId', authenticate, enroll);
router.get('/my-courses', authenticate, myCourses);

export default router;
