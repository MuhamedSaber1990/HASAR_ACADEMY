import { Progress } from '@/components/ui/progress';

interface ProgressBarProps {
  progress: number;
  completedLessons?: number;
  totalLessons?: number;
  showLabel?: boolean;
}

export function ProgressBar({ 
  progress, 
  completedLessons, 
  totalLessons,
  showLabel = true 
}: ProgressBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        {showLabel && (
          <span className="text-muted-foreground">
            {completedLessons !== undefined && totalLessons !== undefined
              ? `${completedLessons} of ${totalLessons} lessons`
              : `${progress}% complete`}
          </span>
        )}
        <span className="font-medium">{Math.round(progress)}%</span>
      </div>
      <Progress value={progress} className="h-2" />
    </div>
  );
}
