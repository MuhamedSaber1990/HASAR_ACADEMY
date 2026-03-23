import { Response } from 'express';
import { db } from '../../db/index.js';
import { progress, lessons, courses, enrollments } from '../../db/schema.js';
import { eq, and } from 'drizzle-orm';
import { AuthRequest } from '../../middleware/auth.js';

export const completeLesson = async (req: AuthRequest, res: Response) => {
  try {
    const { lessonId } = req.params;

    const lesson = await db.query.lessons.findFirst({
      where: eq(lessons.id, Number(lessonId)),
    });

    if (!lesson) {
      return res.status(404).json({ error: 'Lesson not found' });
    }

    const enrollment = await db.query.enrollments.findFirst({
      where: and(
        eq(enrollments.userId, req.user!.id),
        eq(enrollments.courseId, lesson.courseId)
      ),
    });

    if (!enrollment) {
      return res.status(400).json({ error: 'Not enrolled in this course' });
    }

    const existingProgress = await db.query.progress.findFirst({
      where: and(
        eq(progress.userId, req.user!.id),
        eq(progress.lessonId, Number(lessonId))
      ),
    });

    if (existingProgress) {
      const [updatedProgress] = await db.update(progress)
        .set({ completed: true, completedAt: new Date() })
        .where(eq(progress.id, existingProgress.id))
        .returning();
      return res.json({ progress: updatedProgress });
    }

    const [newProgress] = await db.insert(progress).values({
      userId: req.user!.id,
      lessonId: Number(lessonId),
      completed: true,
      completedAt: new Date(),
    }).returning();

    res.status(201).json({ progress: newProgress });
  } catch (error) {
    console.error('Complete lesson error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getCourseProgress = async (req: AuthRequest, res: Response) => {
  try {
    const { courseId } = req.params;

    const course = await db.query.courses.findFirst({
      where: eq(courses.id, Number(courseId)),
      with: {
        lessons: true,
      },
    });

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    const lessonIds = course.lessons.map((l: { id: number }) => l.id);

    if (lessonIds.length === 0) {
      return res.json({ progress: 0, completedLessons: 0, totalLessons: 0 });
    }

    const completedProgress = await db.select()
      .from(progress)
      .where(and(
        eq(progress.userId, req.user!.id),
        eq(progress.completed, true)
      ));

    const completedLessonIds = completedProgress
      .filter((p: { lessonId: number }) => lessonIds.includes(p.lessonId))
      .map((p: { lessonId: number }) => p.lessonId);

    const progressPercent = (completedLessonIds.length / lessonIds.length) * 100;

    res.json({
      progress: Math.round(progressPercent),
      completedLessons: completedLessonIds.length,
      totalLessons: lessonIds.length,
    });
  } catch (error) {
    console.error('Get course progress error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
