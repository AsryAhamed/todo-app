import { useTasks } from '../context/TaskContext';
import TaskItem from './TaskItem';
import TaskFilters from './TaskFilters';

const TaskList = () => {
  const { tasks, toggleTask, deleteTask } = useTasks(); // Add these

  return (
    <div className="space-y-6">
      <TaskFilters />
      {tasks.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-2xl flex items-center justify-center shadow-xl">
            📝
          </div>
          <h3 className="text-2xl font-bold text-slate-700 dark:text-slate-200 mb-2">No tasks yet</h3>
          <p className="text-slate-500 dark:text-slate-400">Add your first task above to get started!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {tasks.map(task => (
            <TaskItem key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;
