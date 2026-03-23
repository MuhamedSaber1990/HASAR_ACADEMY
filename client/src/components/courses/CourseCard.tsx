import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { BookOpen } from 'lucide-react';
import { Course } from '@/api/courses';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow overflow-hidden group">
      {course.thumbnail && (
        <div className="aspect-video overflow-hidden">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="text-lg line-clamp-1">{course.title}</CardTitle>
        <CardDescription className="line-clamp-2">
          {course.description || 'No description available'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar className="w-6 h-6">
              <AvatarFallback className="text-xs">
                {course.instructor.name[0]}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground">
              {course.instructor.name}
            </span>
          </div>
          <span className="font-bold text-gold">
            {course.price === '0' ? 'Free' : `$${course.price}`}
          </span>
        </div>
        <Link to={`/courses/${course.id}`}>
          <Button className="w-full mt-4">
            <BookOpen className="w-4 h-4 mr-2" />
            View Course
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
