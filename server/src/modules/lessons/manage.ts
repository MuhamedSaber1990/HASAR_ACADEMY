import { Response } from 'express';
import { db } from '../../db/index.js';
import { lessons, courses } from '../../db/schema.js';
import { eq } from 'drizzle-orm';
import { AuthRequest } from '../../middleware/auth.js';

export const createLesson = async (req: AuthRequest, res: Response) => {
  try {
    const { courseId } = req.params;
    const { title, content, videoUrl, duration, orderIndex } = req.body;

    const course = await db.query.courses.findFirst({
      where: eq(courses.id, Number(courseId)),
    });

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    if (course.instructorId !== req.user?.id && req.user?.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to add lessons to this course' });
    }

    const [newLesson] = await db.insert(lessons).values({
      courseId: Number(courseId),
      title,
      content,
      videoUrl,
      duration,
      orderIndex: orderIndex || 0,
      isPublished: false,
    }).returning();

    res.status(201).json({ lesson: newLesson });
  } catch (error) {
    console.error('Create lesson error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateLesson = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { title, content, videoUrl, duration, orderIndex, isPublished } = req.body;

    const lesson = await db.query.lessons.findFirst({
      where: eq(lessons.id, Number(id)),
    });

    if (!lesson) {
      return res.status(404).json({ error: 'Lesson not found' });
    }

    const course = await db.query.courses.findFirst({
      where: eq(courses.id, lesson.courseId),
    });

    if (course?.instructorId !== req.user?.id && req.user?.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to update this lesson' });
    }

    const [updatedLesson] = await db.update(lessons)
      .set({
        title: title ?? undefined,
        content: content ?? undefined,
        videoUrl: videoUrl ?? undefined,
        duration: duration ?? undefined,
        orderIndex: orderIndex ?? undefined,
        isPublished: isPublished ?? undefined,
      })
      .where(eq(lessons.id, Number(id)))
      .returning();

    res.json({ lesson: updatedLesson });
  } catch (error) {
    console.error('Update lesson error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteLesson = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const lesson = await db.query.lessons.findFirst({
      where: eq(lessons.id, Number(id)),
    });

    if (!lesson) {
      return res.status(404).json({ error: 'Lesson not found' });
    }

    const course = await db.query.courses.findFirst({
      where: eq(courses.id, lesson.courseId),
    });

    if (course?.instructorId !== req.user?.id && req.user?.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to delete this lesson' });
    }

    await db.delete(lessons).where(eq(lessons.id, Number(id)));

    res.json({ message: 'Lesson deleted successfully' });
  } catch (error) {
    console.error('Delete lesson error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
