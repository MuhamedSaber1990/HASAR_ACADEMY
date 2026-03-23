import { Router } from 'express';
import { listCourses } from '../modules/courses/list.js';
import { getCourseById } from '../modules/courses/getById.js';
import { createCourse, updateCourse, deleteCourse } from '../modules/courses/manage.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const router = Router();

router.get('/', listCourses);
router.get('/:id', getCourseById);
router.post('/', authenticate, requireRole('instructor', 'admin'), createCourse);
router.patch('/:id', authenticate, requireRole('instructor', 'admin'), updateCourse);
router.delete('/:id', authenticate, requireRole('instructor', 'admin'), deleteCourse);

export default router;
