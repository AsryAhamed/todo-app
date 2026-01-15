import { useState } from 'react';
import { FiEdit3, FiTrash2, FiCalendar, FiFlag, FiClock } from 'react-icons/fi';
import { useTasks } from '../context/TaskContext';

const TaskItem = ({ task }) => {
  const { deleteTask, toggleTask } = useTasks();
  const [showButtons, setShowButtons] = useState(false);
  
  const getPriorityClass = (priority) => {
    return `task-priority-${priority}`;
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date();

  return (
    <div 
      className={`group relative bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg hover:shadow-2xl border border-white/50 dark:border-slate-700/50 transition-all duration-300 hover:scale-[1.02] animate-fade-in ${getPriorityClass(task.priority)}`}
      onMouseEnter={() => setShowButtons(true)}
      onMouseLeave={() => setShowButtons(false)}
    >
      {/* Overdue indicator */}
      {isOverdue && (
        <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1 animate-pulse">
          <FiClock className="w-3 h-3" />
          Overdue
        </div>
      )}
      
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <label className="relative flex-shrink-0 mt-1">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTask(task.id)}
            className="w-6 h-6 text-indigo-600 rounded-lg focus:ring-indigo-500 border-2 border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-800"
          />
        </label>

        {/* Task content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <h3 className={`font-semibold text-lg ${task.completed ? 'line-through text-slate-500 dark:text-slate-400' : ''}`}>
              {task.title}
            </h3>
            
            {/* Priority indicator */}
            <div className={`px-2 py-1 rounded-full text-xs font-semibold flex-shrink-0 ${getPriorityClass(task.priority)}`}>
              {task.priority.toUpperCase()}
            </div>
          </div>

          {/* Due date */}
          {task.dueDate && (
            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 mb-4">
              <FiCalendar className="w-4 h-4 flex-shrink-0" />
              {new Date(task.dueDate).toLocaleDateString()}
              {isOverdue && <span className="text-red-500 font-semibold"> (Overdue)</span>}
            </div>
          )}
        </div>
      </div>

      {/* Action buttons */}
      {showButtons && (
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-xl p-2 shadow-lg border border-white/50 dark:border-slate-700/50">
          <button className="p-2 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 rounded-lg transition-colors">
            <FiEdit3 className="w-4 h-4 text-indigo-600" />
          </button>
          <button 
            onClick={() => deleteTask(task.id)}
            className="p-2 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-lg transition-colors"
          >
            <FiTrash2 className="w-4 h-4 text-red-600" />
          </button>
        </div>
      )}
    </div>
  );
};

export default TaskItem;
