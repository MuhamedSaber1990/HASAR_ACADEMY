import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { coursesApi, Course, Lesson } from '@/api/courses';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { LessonList } from '@/components/courses/LessonList';
import { ProgressBar } from '@/components/courses/ProgressBar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, PlayCircle, CheckCircle } from 'lucide-react';

export default function LessonPlayerPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [course, setCourse] = useState<Course | null>(null);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(false);

  useEffect(() => {
    if (id) loadCourse();
  }, [id]);

  useEffect(() => {
    if (course?.lessons?.length && !currentLesson) {
      setCurrentLesson(course.lessons[0]);
    }
  }, [course]);

  const loadCourse = async () => {
    if (!id) return;
    const { data } = await coursesApi.getById(Number(id));
    if (data?.course) {
      setCourse(data.course);
      if (data.course.lessons?.length) {
        setCurrentLesson(data.course.lessons[0]);
      }
    }
    loadProgress();
    setLoading(false);
  };

  const loadProgress = async () => {
    if (!id) return;
    const { data } = await coursesApi.getProgress(Number(id));
    if (data) {
      setProgress(data.progress);
    }
  };

  const handleCompleteLesson = async (lessonId: number) => {
    setCompleting(true);
    await coursesApi.completeLesson(lessonId);
    setCompletedLessons([...completedLessons, lessonId]);
    await loadProgress();
    setCompleting(false);
  };

  const handleNextLesson = () => {
    if (!course?.lessons || !currentLesson) return;
    const currentIndex = course.lessons.findIndex(l => l.id === currentLesson.id);
    if (currentIndex < course.lessons.length - 1) {
      setCurrentLesson(course.lessons[currentIndex + 1]);
    }
  };

  const handlePrevLesson = () => {
    if (!course?.lessons || !currentLesson) return;
    const currentIndex = course.lessons.findIndex(l => l.id === currentLesson.id);
    if (currentIndex > 0) {
      setCurrentLesson(course.lessons[currentIndex - 1]);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <p>Loading...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (!course) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p>Course not found</p>
          <Link to="/dashboard">
            <Button className="mt-4">Back to Dashboard</Button>
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const currentIndex = course.lessons?.findIndex(l => l.id === currentLesson?.id) ?? -1;
  const isLastLesson = currentIndex === (course.lessons?.length ?? 1) - 1;
  const isFirstLesson = currentIndex === 0;
  const isCompleted = currentLesson ? completedLessons.includes(currentLesson.id) : false;

  return (
    <DashboardLayout>
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Video Player Area */}
        <div className="lg:col-span-2 space-y-4">
          <div className="aspect-video bg-black rounded-lg flex items-center justify-center">
            {currentLesson?.videoUrl ? (
              <video
                src={currentLesson.videoUrl}
                controls
                className="w-full h-full rounded-lg"
              />
            ) : (
              <div className="text-center text-muted-foreground">
                <PlayCircle className="w-16 h-16 mx-auto mb-4" />
                <p>No video available for this lesson</p>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handlePrevLesson}
              disabled={isFirstLesson}
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            
            <div className="text-center">
              <h2 className="font-bold">{currentLesson?.title}</h2>
              <p className="text-sm text-muted-foreground">
                Lesson {currentIndex + 1} of {course.lessons?.length}
              </p>
            </div>

            {isLastLesson ? (
              <Button
                onClick={() => handleCompleteLesson(currentLesson!.id)}
                disabled={completing || isCompleted}
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                {completing ? 'Saving...' : isCompleted ? 'Completed' : 'Complete Course'}
              </Button>
            ) : (
              <Button
                onClick={handleNextLesson}
              >
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>

          {currentLesson?.content && (
            <Card>
              <CardHeader>
                <CardTitle>Lesson Content</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  {currentLesson.content}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar - Course Content */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{course.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <ProgressBar 
                progress={progress} 
                completedLessons={completedLessons.length}
                totalLessons={course.lessons?.length}
              />
            </CardContent>
          </Card>

          <div>
            <h3 className="font-bold mb-3">Course Content</h3>
            <LessonList
              lessons={course.lessons || []}
              completedLessons={completedLessons}
              onLessonComplete={handleCompleteLesson}
              currentLessonId={currentLesson?.id}
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
