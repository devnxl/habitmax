import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Task } from './TaskList';

interface TaskPieChartProps {
  tasks: Task[];
}

const categoryColors = {
  Growth: '#4CAF50',
  Health: '#2196F3',
  School: '#FF9800'
};

export function TaskPieChart({ tasks }: TaskPieChartProps) {
  // Calculate durations by category for unchecked tasks only
  const categoryData = tasks
    .filter(task => !task.completed)
    .reduce((acc, task) => {
      acc[task.category] = (acc[task.category] || 0) + task.duration;
      return acc;
    }, {} as Record<string, number>);

  const chartData = Object.entries(categoryData).map(([category, duration]) => ({
    name: category,
    value: duration,
    color: categoryColors[category as keyof typeof categoryColors]
  }));

  const totalHours = chartData.reduce((sum, item) => sum + item.value, 0) / 60;

  if (chartData.length === 0) {
    return (
      <div className="w-full h-64 md:h-80 flex items-center justify-center border rounded-lg bg-gray-50">
        <p className="text-gray-500">No uncompleted tasks to display</p>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      const hours = (data.value / 60).toFixed(1);
      return (
        <div className="bg-white p-2 border rounded shadow">
          <p>{`${data.name}: ${hours} Hours`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full">
      <h3 className="mb-4 text-center">Uncompleted Tasks by Category</h3>
      <div className="bg-white border rounded-lg p-4">
        <div className="h-64 md:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                outerRadius={window.innerWidth < 768 ? 60 : 80}
                dataKey="value"
                label={({ name, value }) => `${(value / 60).toFixed(1)}h`}
                labelLine={false}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                formatter={(value) => value}
                wrapperStyle={{ paddingTop: '10px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="text-center mt-2">
          <p className="text-gray-600 text-sm">
            Total Remaining: <span className="font-medium">{totalHours.toFixed(1)} Hours</span>
          </p>
        </div>
      </div>
    </div>
  );
}