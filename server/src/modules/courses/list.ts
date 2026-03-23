import { Request, Response } from 'express';
import { db } from '../../db/index.js';
import { courses, users } from '../../db/schema.js';
import { eq, asc } from 'drizzle-orm';

export const listCourses = async (req: Request, res: Response) => {
  try {
    const { category } = req.query;

    const allCourses = await db.select({
      id: courses.id,
      title: courses.title,
      description: courses.description,
      thumbnail: courses.thumbnail,
      price: courses.price,
      isPublished: courses.isPublished,
      category: courses.category,
      createdAt: courses.createdAt,
      instructor: {
        id: users.id,
        name: users.name,
        avatarUrl: users.avatarUrl,
      },
    })
      .from(courses)
      .innerJoin(users, eq(courses.instructorId, users.id))
      .where(eq(courses.isPublished, true))
      .orderBy(asc(courses.createdAt));

    const filtered = category
      ? allCourses.filter((c: { category: string | null }) => c.category === category)
      : allCourses;

    res.json({ courses: filtered });
  } catch (error) {
    console.error('List courses error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
