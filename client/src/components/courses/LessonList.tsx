import { useState } from 'react';
import { Lesson } from '@/api/courses';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlayCircle, CheckCircle, Lock } from 'lucide-react';

interface LessonListProps {
  lessons: Lesson[];
  completedLessons?: number[];
  onLessonComplete?: (lessonId: number) => void;
  currentLessonId?: number;
}

export function LessonList({ lessons, completedLessons = [], onLessonComplete, currentLessonId }: LessonListProps) {
  const [playing, setPlaying] = useState<number | null>(null);

  const formatDuration = (seconds?: number) => {
    if (!seconds) return '0 min';
    const mins = Math.floor(seconds / 60);
    return `${mins} min`;
  };

  return (
    <div className="space-y-2">
      {lessons.map((lesson, index) => {
        const isCompleted = completedLessons.includes(lesson.id);
        const isPlaying = playing === lesson.id;
        const isCurrent = currentLessonId === lesson.id;

        return (
          <Card 
            key={lesson.id} 
            className={`transition-colors ${
              isCurrent ? 'border-primary' : ''
            } ${isCompleted ? 'bg-green-500/5' : ''}`}
          >
            <CardContent className="flex items-center gap-4 p-4">
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0
                ${isCompleted ? 'bg-green-500/20 text-green-500' : 'bg-primary/10 text-primary'}
              `}>
                {isCompleted ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  <span className="font-medium">{index + 1}</span>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className={`font-medium ${isCompleted ? 'text-muted-foreground line-through' : ''}`}>
                  {lesson.title}
                </h4>
                {lesson.duration && (
                  <p className="text-sm text-muted-foreground">
                    {formatDuration(lesson.duration)}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2">
                {onLessonComplete && !isCompleted && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => onLessonComplete(lesson.id)}
                  >
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Mark Complete
                  </Button>
                )}
                <Button 
                  variant={isPlaying ? "default" : "ghost"} 
                  size="icon"
                  onClick={() => setPlaying(isPlaying ? null : lesson.id)}
                >
                  <PlayCircle className="w-5 h-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
