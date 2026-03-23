import { Response } from 'express';
import { db } from '../../db/index.js';
import { enrollments, courses, users } from '../../db/schema.js';
import { eq, and } from 'drizzle-orm';
import { AuthRequest } from '../../middleware/auth.js';

export const enroll = async (req: AuthRequest, res: Response) => {
  try {
    const { courseId } = req.params;

    const course = await db.query.courses.findFirst({
      where: eq(courses.id, Number(courseId)),
    });

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    const existingEnrollment = await db.query.enrollments.findFirst({
      where: and(
        eq(enrollments.userId, req.user!.id),
        eq(enrollments.courseId, Number(courseId))
      ),
    });

    if (existingEnrollment) {
      return res.status(400).json({ error: 'Already enrolled in this course' });
    }

    const [newEnrollment] = await db.insert(enrollments).values({
      userId: req.user!.id,
      courseId: Number(courseId),
    }).returning();

    res.status(201).json({ enrollment: newEnrollment });
  } catch (error) {
    console.error('Enroll error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const myCourses = async (req: AuthRequest, res: Response) => {
  try {
    const userEnrollments = await db.select({
      id: enrollments.id,
      enrolledAt: enrollments.enrolledAt,
      completedAt: enrollments.completedAt,
      course: {
        id: courses.id,
        title: courses.title,
        description: courses.description,
        thumbnail: courses.thumbnail,
        price: courses.price,
        instructor: {
          id: users.id,
          name: users.name,
        },
      },
    })
      .from(enrollments)
      .innerJoin(courses, eq(enrollments.courseId, courses.id))
      .innerJoin(users, eq(courses.instructorId, users.id))
      .where(eq(enrollments.userId, req.user!.id));

    res.json({ enrollments: userEnrollments });
  } catch (error) {
    console.error('My courses error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
