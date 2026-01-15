import { useState } from 'react';
import { FiPlus, FiCalendar, FiFlag } from 'react-icons/fi';
import { useTasks } from '../context/TaskContext';

const TaskForm = () => {
  const { addTask } = useTasks();
  const [formData, setFormData] = useState({
    title: '',
    priority: 'medium',
    dueDate: '',
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (formData.dueDate && new Date(formData.dueDate) < new Date()) {
      newErrors.dueDate = 'Due date cannot be in the past';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      addTask({ ...formData, title: formData.title.trim() });
      setFormData({ title: '', priority: 'medium', dueDate: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="animate-slide-in">
      <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/50 dark:border-slate-700/50">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <input
              type="text"
              placeholder="Add a new task..."
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full p-4 rounded-xl bg-white/50 dark:bg-slate-700/50 border border-white/30 dark:border-slate-600/50 focus:border-indigo-400 dark:focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-800/50 transition-all duration-300 text-lg placeholder-slate-500 dark:placeholder-slate-400"
              required
            />
            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
          </div>
          
          <div className="flex items-center gap-2">
            <FiFlag className="w-5 h-5 text-slate-500 flex-shrink-0" />
            <select
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              className="flex-1 p-3 rounded-xl bg-white/50 dark:bg-slate-700/50 border border-white/30 dark:border-slate-600/50 focus:border-indigo-400 dark:focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-800/50 transition-all duration-300"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          
          <div className="flex items-center gap-2">
            <FiCalendar className="w-5 h-5 text-slate-500 flex-shrink-0" />
            <input
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              className="flex-1 p-3 rounded-xl bg-white/50 dark:bg-slate-700/50 border border-white/30 dark:border-slate-600/50 focus:border-indigo-400 dark:focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-800/50 transition-all duration-300"
            />
            {errors.dueDate && <p className="text-red-500 text-sm mt-1 w-full">{errors.dueDate}</p>}
          </div>
        </div>
        
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 animate-bounce-in"
        >
          <FiPlus className="w-5 h-5" />
          Add Task
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
