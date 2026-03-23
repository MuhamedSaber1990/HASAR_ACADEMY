import { api } from './client';

export interface Course {
  id: number;
  title: string;
  description?: string;
  thumbnail?: string;
  price: string;
  isPublished: boolean;
  category?: string;
  createdAt: string;
  instructor: {
    id: number;
    name: string;
    avatarUrl?: string;
  };
  lessons?: Lesson[];
}

export interface Lesson {
  id: number;
  courseId: number;
  title: string;
  content?: string;
  videoUrl?: string;
  duration?: number;
  orderIndex: number;
  isPublished: boolean;
}

export interface CourseListResponse {
  courses: Course[];
}

export interface CourseDetailResponse {
  course: Course;
}

export interface Enrollment {
  id: number;
  enrolledAt: string;
  completedAt?: string;
  course: {
    id: number;
    title: string;
    description?: string;
    thumbnail?: string;
    price: string;
    instructor: {
      id: number;
      name: string;
    };
  };
}

export interface ProgressResponse {
  progress: number;
  completedLessons: number;
  totalLessons: number;
}

export const coursesApi = {
  list: (category?: string) =>
    api.get<CourseListResponse>(`/courses${category ? `?category=${category}` : ''}`),

  getById: (id: number) =>
    api.get<CourseDetailResponse>(`/courses/${id}`),

  create: (data: Partial<Course>) =>
    api.post<{ course: Course }>('/courses', data),

  update: (id: number, data: Partial<Course>) =>
    api.patch<{ course: Course }>(`/courses/${id}`, data),

  delete: (id: number) =>
    api.delete<void>(`/courses/${id}`),

  enroll: (courseId: number) =>
    api.post<{ enrollment: Enrollment }>(`/enrollments/course/${courseId}`),

  myCourses: () =>
    api.get<{ enrollments: Enrollment[] }>('/enrollments/my-courses'),

  getProgress: (courseId: number) =>
    api.get<ProgressResponse>(`/progress/course/${courseId}`),

  completeLesson: (lessonId: number) =>
    api.post<{ progress: unknown }>(`/progress/lesson/${lessonId}/complete`),
};
