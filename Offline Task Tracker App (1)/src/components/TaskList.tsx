import { Checkbox } from "./ui/checkbox";
import { Button } from "./ui/button";
import { Trash2 } from "lucide-react";

export interface Task {
  id: string;
  time: string;
  duration: number;
  name: string;
  category: 'Growth' | 'Health' | 'School';
  completed: boolean;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
}

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

const categoryColors = {
  Growth: '#4CAF50',
  Health: '#2196F3',
  School: '#FF9800'
};

export function TaskList({ tasks, onToggleTask, onDeleteTask }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No tasks for this day. Add your first task!</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="overflow-x-auto">
        <div className="min-w-full">
          {/* Mobile Card Layout */}
          <div className="block md:hidden space-y-3">
            {tasks.map((task) => (
              <div 
                key={task.id} 
                className={`bg-white border rounded-lg p-4 ${task.completed ? 'opacity-60' : ''}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm text-gray-600">{task.time}</span>
                      <span className="text-sm text-gray-400">•</span>
                      <span className="text-sm text-gray-600">{task.duration}min</span>
                    </div>
                    <h4 className="font-medium">{task.name}</h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      checked={task.completed}
                      onCheckedChange={() => onToggleTask(task.id)}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDeleteTask(task.id)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <span 
                  className="px-2 py-1 rounded text-white text-xs"
                  style={{ backgroundColor: categoryColors[task.category] }}
                >
                  {task.category}
                </span>
              </div>
            ))}
          </div>

          {/* Desktop Table Layout */}
          <div className="hidden md:block">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left p-3 bg-blue-500 text-white">TIME</th>
                  <th className="text-left p-3 bg-blue-500 text-white">DURATION</th>
                  <th className="text-left p-3 bg-blue-500 text-white">NAME</th>
                  <th className="text-left p-3 bg-blue-500 text-white">CATEGORY</th>
                  <th className="text-left p-3 bg-blue-500 text-white">STATUS</th>
                  <th className="text-left p-3 bg-blue-500 text-white">ACTION</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr 
                    key={task.id} 
                    className={`border-b border-gray-200 ${task.completed ? 'opacity-60' : ''}`}
                  >
                    <td className="p-3">{task.time}</td>
                    <td className="p-3">{task.duration}min</td>
                    <td className="p-3">{task.name}</td>
                    <td className="p-3">
                      <span 
                        className="px-2 py-1 rounded text-white text-sm"
                        style={{ backgroundColor: categoryColors[task.category] }}
                      >
                        {task.category}
                      </span>
                    </td>
                    <td className="p-3">
                      <Checkbox
                        checked={task.completed}
                        onCheckedChange={() => onToggleTask(task.id)}
                      />
                    </td>
                    <td className="p-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDeleteTask(task.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}