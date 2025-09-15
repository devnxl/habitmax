import { Button } from './ui/button';

interface DaySelectorProps {
  selectedDay: string;
  onDayChange: (day: string) => void;
}

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export function DaySelector({ selectedDay, onDayChange }: DaySelectorProps) {
  return (
    <div className="mb-6">
      <h3 className="mb-3 text-center">Select Day</h3>
      <div className="flex flex-wrap gap-2 justify-center">
        {days.map((day) => (
          <Button
            key={day}
            variant={selectedDay === day ? "default" : "outline"}
            size="sm"
            onClick={() => onDayChange(day)}
            className="flex-1 min-w-0 text-xs sm:text-sm px-2 sm:px-3"
          >
            <span className="sm:hidden">{day.slice(0, 3)}</span>
            <span className="hidden sm:inline">{day}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}