import { Request, Response } from 'express';
import { db } from '../../db/index.js';
import { courses, lessons, users } from '../../db/schema.js';
import { eq, asc } from 'drizzle-orm';

export const getCourseById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const course = await db.query.courses.findFirst({
      where: eq(courses.id, Number(id)),
      with: {
        lessons: {
          where: eq(lessons.isPublished, true),
          orderBy: asc(lessons.orderIndex),
        },
      },
    });

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    const instructor = await db.query.users.findFirst({
      where: eq(users.id, course.instructorId),
    });

    res.json({
      course: {
        ...course,
        instructor: instructor ? {
          id: instructor.id,
          name: instructor.name,
          avatarUrl: instructor.avatarUrl,
        } : null,
      },
    });
  } catch (error) {
    console.error('Get course error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
