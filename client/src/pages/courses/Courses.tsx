import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { coursesApi, Course } from '@/api/courses';
import { CourseList } from '@/components/courses';
import { CourseListSkeleton } from '@/components/ui/skeletons';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    const { data, error: err } = await coursesApi.list();
    if (err) {
      setError(err);
    } else if (data?.courses) {
      setCourses(data.courses);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="font-display text-xl font-bold text-gold">
            Hasar Academy
          </Link>
          <nav className="flex items-center gap-4">
            <Link to="/dashboard">
              <Button variant="ghost">Dashboard</Button>
            </Link>
            <Link to="/portfolios">
              <Button variant="ghost">Portfolios</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold mb-2">Course Catalog</h1>
          <p className="text-muted-foreground">
            Explore our courses and start learning today
          </p>
        </div>

        {loading ? (
          <CourseListSkeleton />
        ) : error ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-destructive mb-4">Failed to load courses: {error}</p>
              <Button onClick={loadCourses}>Try Again</Button>
            </CardContent>
          </Card>
        ) : courses.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground mb-4">
                No courses available yet. Check back later!
              </p>
              <Link to="/">
                <Button variant="outline">Back to Home</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <CourseList courses={courses} />
        )}
      </main>
    </div>
  );
}
