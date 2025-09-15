import { useState } from 'react';
import { TaskPieChart } from './components/TaskPieChart';
import { TaskList, Task } from './components/TaskList';
import { AddTaskForm } from './components/AddTaskForm';
import { DaySelector } from './components/DaySelector';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Button } from './components/ui/button';
import { RotateCcw } from 'lucide-react';

// Sample data to get started
const sampleTasks: Task[] = [
  // Monday
  {
    id: '1',
    time: '06:00 - 06:10',
    duration: 10,
    name: 'Morning Prep',
    category: 'Health',
    completed: false,
    day: 'Monday'
  },
  {
    id: '2',
    time: '06:10 - 06:40',
    duration: 30,
    name: 'Workout',
    category: 'Health',
    completed: false,
    day: 'Monday'
  },
  {
    id: '3',
    time: '07:00 - 09:00',
    duration: 120,
    name: 'Study Session',
    category: 'School',
    completed: false,
    day: 'Monday'
  },
  {
    id: '4',
    time: '09:00 - 09:30',
    duration: 30,
    name: 'Breakfast',
    category: 'Health',
    completed: false,
    day: 'Monday'
  },
  {
    id: '5',
    time: '09:30 - 12:00',
    duration: 150,
    name: 'Classes',
    category: 'School',
    completed: false,
    day: 'Monday'
  },
  {
    id: '6',
    time: '20:00 - 21:00',
    duration: 60,
    name: 'Personal Development',
    category: 'Growth',
    completed: false,
    day: 'Monday'
  },
  // Tuesday
  {
    id: '7',
    time: '07:00 - 07:30',
    duration: 30,
    name: 'Morning Walk',
    category: 'Health',
    completed: false,
    day: 'Tuesday'
  },
  {
    id: '8',
    time: '08:00 - 10:00',
    duration: 120,
    name: 'Research',
    category: 'School',
    completed: false,
    day: 'Tuesday'
  },
  {
    id: '9',
    time: '19:00 - 20:00',
    duration: 60,
    name: 'Reading',
    category: 'Growth',
    completed: false,
    day: 'Tuesday'
  },
  // Wednesday
  {
    id: '10',
    time: '06:30 - 07:00',
    duration: 30,
    name: 'Meditation',
    category: 'Growth',
    completed: false,
    day: 'Wednesday'
  },
  {
    id: '11',
    time: '10:00 - 12:00',
    duration: 120,
    name: 'Project Work',
    category: 'School',
    completed: false,
    day: 'Wednesday'
  },
  {
    id: '12',
    time: '17:00 - 17:30',
    duration: 30,
    name: 'Gym',
    category: 'Health',
    completed: false,
    day: 'Wednesday'
  }
];

export default function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('taskTracker', sampleTasks);
  const [selectedDay, setSelectedDay] = useState<string>('Monday');

  // Filter tasks for the selected day
  const dayTasks = tasks.filter(task => task.day === selectedDay);

  const addTask = (newTask: Omit<Task, 'id'>) => {
    const task: Task = {
      ...newTask,
      id: Date.now().toString()
    };
    setTasks(prev => [...prev, task]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev => 
      prev.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const resetDayTasks = () => {
    setTasks(prev => prev.map(task => 
      task.day === selectedDay ? { ...task, completed: false } : task
    ));
  };

  const clearDayTasks = () => {
    setTasks(prev => prev.filter(task => task.day !== selectedDay));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-2 text-center">Weekly Task Tracker</h1>
          <p className="text-gray-600 text-center text-sm sm:text-base">Track your daily schedule and progress</p>
        </div>

        {/* Day Selector */}
        <DaySelector selectedDay={selectedDay} onDayChange={setSelectedDay} />

        {/* Main Content - Mobile First Layout */}
        <div className="space-y-6">
          
          {/* Add Task Form - Top on Mobile */}
          <div className="w-full">
            <AddTaskForm onAddTask={addTask} selectedDay={selectedDay} />
          </div>

          {/* Chart - Middle */}
          <div className="w-full flex justify-center">
            <div className="w-full max-w-md">
              <TaskPieChart tasks={dayTasks} />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 max-w-md mx-auto">
            <Button 
              onClick={resetDayTasks} 
              variant="outline" 
              className="flex-1 text-sm"
              disabled={dayTasks.length === 0}
            >
              <RotateCcw className="h-4 w-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Reset Day</span>
              <span className="sm:hidden">Reset</span>
            </Button>
            <Button 
              onClick={clearDayTasks} 
              variant="destructive" 
              className="flex-1 text-sm"
              disabled={dayTasks.length === 0}
            >
              <span className="hidden sm:inline">Clear Day</span>
              <span className="sm:hidden">Clear</span>
            </Button>
          </div>

          {/* Task List - Bottom */}
          <div className="w-full">
            <div className="mb-4">
              <h2 className="text-center">{selectedDay} Schedule</h2>
            </div>
            <TaskList 
              tasks={dayTasks} 
              onToggleTask={toggleTask} 
              onDeleteTask={deleteTask} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}