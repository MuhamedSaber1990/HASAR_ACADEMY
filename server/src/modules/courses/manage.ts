import { Response } from 'express';
import { db } from '../../db/index.js';
import { courses } from '../../db/schema.js';
import { eq } from 'drizzle-orm';
import { AuthRequest } from '../../middleware/auth.js';

export const createCourse = async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, thumbnail, price, category } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const [newCourse] = await db.insert(courses).values({
      title,
      description,
      thumbnail,
      instructorId: req.user!.id,
      price: price || 0,
      category,
      isPublished: false,
    }).returning();

    res.status(201).json({ course: newCourse });
  } catch (error) {
    console.error('Create course error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateCourse = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { title, description, thumbnail, price, category, isPublished } = req.body;

    const course = await db.query.courses.findFirst({
      where: eq(courses.id, Number(id)),
    });

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    if (course.instructorId !== req.user?.id && req.user?.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to update this course' });
    }

    const [updatedCourse] = await db.update(courses)
      .set({
        title: title ?? undefined,
        description: description ?? undefined,
        thumbnail: thumbnail ?? undefined,
        price: price ?? undefined,
        category: category ?? undefined,
        isPublished: isPublished ?? undefined,
      })
      .where(eq(courses.id, Number(id)))
      .returning();

    res.json({ course: updatedCourse });
  } catch (error) {
    console.error('Update course error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteCourse = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const course = await db.query.courses.findFirst({
      where: eq(courses.id, Number(id)),
    });

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    if (course.instructorId !== req.user?.id && req.user?.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to delete this course' });
    }

    await db.delete(courses).where(eq(courses.id, Number(id)));

    res.json({ message: 'Course deleted successfully' });
  } catch (error) {
    console.error('Delete course error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
