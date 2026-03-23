import { db } from './src/db/index.js';
import { users, courses, lessons } from './src/db/schema.js';
import { eq } from 'drizzle-orm';
import 'dotenv/config';

async function seed() {
  console.log('Seeding database...');

  // Get instructor user
  const instructor = await db.query.users.findFirst({
    where: eq(users.email, 'instructor@hasar.com'),
  });

  if (!instructor) {
    console.log('Creating instructor user...');
    const [instructorUser] = await db.insert(users).values({
      email: 'instructor@hasar.com',
      passwordHash: '$2a$10$dummy', // Won't be used
      name: 'Maria Garcia',
      role: 'instructor',
    }).returning();
    
    console.log('Created instructor:', instructorUser);
  } else {
    // Update to instructor
    await db.update(users).set({ role: 'instructor' }).where(eq(users.id, instructor.id));
    console.log('Updated user to instructor');
  }

  // Get instructor again
  const inst = await db.query.users.findFirst({
    where: eq(users.email, 'instructor@hasar.com'),
  });

  if (!inst) {
    console.error('Failed to get instructor');
    return;
  }

  // Create courses
  const courseData = [
    {
      title: 'Voice Dubbing Fundamentals',
      description: 'Master the art of voice dubbing for films and TV. Learn about microphone techniques, timing, emotion, and building a professional portfolio.',
      category: 'voice-acting',
      price: '49.99',
      thumbnail: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800',
    },
    {
      title: 'Visual Illustration Masterclass',
      description: 'From sketching to digital art. Learn character design, color theory, and build your portfolio with industry-standard techniques.',
      category: 'illustration',
      price: '79.99',
      thumbnail: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800',
    },
    {
      title: 'Audio Engineering Basics',
      description: 'Learn the fundamentals of audio production. Set up your home studio, edit with Adobe Audition, and produce broadcast-quality audio.',
      category: 'audio',
      price: '39.99',
      thumbnail: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800',
    },
  ];

  for (const c of courseData) {
    const [course] = await db.insert(courses).values({
      ...c,
      instructorId: inst.id,
      isPublished: true,
    }).returning();
    console.log('Created course:', course.title);

    // Add lessons
    const lessonTitles = [
      'Introduction and Setup',
      'Core Techniques',
      'Practice Exercises',
      'Advanced Tips',
      'Final Project',
    ];

    for (let i = 0; i < lessonTitles.length; i++) {
      await db.insert(lessons).values({
        courseId: course.id,
        title: lessonTitles[i],
        content: `This is the ${lessonTitles[i]} lesson for ${course.title}. Practice the techniques shown in this video.`,
        duration: (i + 1) * 600, // 10-50 minutes
        orderIndex: i + 1,
        isPublished: true,
      });
    }
    console.log(`  Added ${lessonTitles.length} lessons`);
  }

  console.log('Seed complete!');
}

seed().catch(console.error);