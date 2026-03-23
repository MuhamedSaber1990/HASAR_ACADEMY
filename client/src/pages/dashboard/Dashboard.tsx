import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { coursesApi, Enrollment } from '@/api/courses';
import { DashboardStatSkeleton, EnrollmentCardSkeleton } from '@/components/ui/skeletons';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { BookOpen, TrendingUp, Award, FolderOpen } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadEnrollments();
  }, []);

  const loadEnrollments = async () => {
    const { data, error: err } = await coursesApi.myCourses();
    if (err) {
      setError(err);
    } else if (data?.enrollments) {
      setEnrollments(data.enrollments);
    }
    setLoading(false);
  };

  const inProgress = enrollments.filter(e => !e.completedAt).length;
  const completed = enrollments.filter(e => e.completedAt).length;

  if (loading) {
    return (
      <DashboardLayout>
        <div className="space-y-8">
          <div>
            <h1 className="text-2xl font-display font-bold">Welcome back!</h1>
            <p className="text-muted-foreground">Loading your dashboard...</p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <DashboardStatSkeleton />
            <DashboardStatSkeleton />
            <DashboardStatSkeleton />
          </div>
          <div className="space-y-4">
            <div className="h-8 w-48 bg-muted rounded animate-pulse" />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <EnrollmentCardSkeleton />
              <EnrollmentCardSkeleton />
              <EnrollmentCardSkeleton />
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome */}
        <div>
          <h1 className="text-2xl font-display font-bold">Welcome back, {user?.name}!</h1>
          <p className="text-muted-foreground">Continue where you left off.</p>
        </div>

        {/* Error State */}
        {error && (
          <Card className="border-destructive">
            <CardContent className="py-4">
              <p className="text-destructive">Failed to load your courses: {error}</p>
              <Button variant="outline" size="sm" onClick={loadEnrollments} className="mt-2">
                Try Again
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">My Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{enrollments.length}</div>
              <p className="text-xs text-muted-foreground">Enrolled courses</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">In Progress</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{inProgress}</div>
              <p className="text-xs text-muted-foreground">Courses in progress</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completed}</div>
              <p className="text-xs text-muted-foreground">Courses completed</p>
            </CardContent>
          </Card>
        </div>

        {/* My Learning */}
        <div>
          <h2 className="text-xl font-bold mb-4">My Learning</h2>
          
          {enrollments.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <FolderOpen className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground mb-4">
                  You haven't enrolled in any courses yet.
                </p>
                <Link to="/courses">
                  <Button>Browse Courses</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {enrollments.map((enrollment) => (
                <Card key={enrollment.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg">{enrollment.course.title}</CardTitle>
                    <CardDescription>
                      Instructor: {enrollment.course.instructor.name}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link to={`/courses/${enrollment.course.id}`}>
                      <Button className="w-full">
                        {enrollment.completedAt ? 'Review Course' : 'Continue Learning'}
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
