import { Badge } from '@/components/ui/badge';
import type { ThemeColors } from '@/contexts/ThemeContext';

interface TaskBadgesProps {
  tasks: string[];
  themeColors: ThemeColors;
  noTasksText: string;
}

export function TaskBadges({ tasks, themeColors, noTasksText }: TaskBadgesProps) {
  if (!tasks || tasks.length === 0) {
    return (
      <span className="text-sm" style={{ color: themeColors.secondary + '80' }}>
        {noTasksText}
      </span>
    );
  }

  const visibleTasks = tasks.slice(0, 3);
  const remainingCount = tasks.length - 3;

  return (
    <div className="flex flex-wrap gap-1">
      {visibleTasks.map((task) => (
        <Badge
          key={task}
          variant="outline"
          className="text-xs"
          style={{ borderColor: themeColors.secondary + '60', color: themeColors.secondary }}
        >
          {task}
        </Badge>
      ))}
      {remainingCount > 0 && (
        <Badge
          variant="outline"
          className="text-xs"
          style={{ borderColor: themeColors.secondary + '60', color: themeColors.secondary }}
        >
          +{remainingCount}
        </Badge>
      )}
    </div>
  );
}
