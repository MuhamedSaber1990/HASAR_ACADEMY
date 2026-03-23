import { CourseCard } from './CourseCard';
import { CourseListSkeleton } from '@/components/ui/skeletons';
import { Course } from '@/api/courses';

interface CourseListProps {
  courses: Course[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

export function CourseList({ courses, loading, error, onRetry }: CourseListProps) {
  if (loading) {
    return <CourseListSkeleton />;
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive mb-4">Failed to load courses</p>
        {onRetry && (
          <button onClick={onRetry} className="text-primary hover:underline">
            Try Again
          </button>
        )}
      </div>
    );
  }

  if (courses.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No courses available yet.</p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}
