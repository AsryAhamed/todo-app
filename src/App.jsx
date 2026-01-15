import { TaskProvider, useTasks } from './context/TaskContext';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import ThemeToggle from './components/ThemeToggle';
import { FiCheckSquare } from 'react-icons/fi';

function AppContent() {
  const { tasks } = useTasks();

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent text-5xl font-black mb-4 animate-bounce-in">
            <FiCheckSquare className="w-12 h-12" />
            Todo App
          </div>
          <h1 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-slate-900 dark:from-white dark:to-slate-200 bg-clip-text text-transparent mb-2">
            Get Things Done
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Organize your tasks with priority levels, due dates, and smart filters. Never miss a deadline again.
          </p>
        </div>

        {/* Theme Toggle */}
        <div className="flex justify-end mb-8">
          <ThemeToggle />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Form - Full width on mobile, sidebar on desktop */}
          <div className="lg:col-span-1">
            <TaskForm />
          </div>
          
          {/* Task List */}
          <div className="lg:col-span-3">
            <TaskList />
          </div>
        </div>

        {/* Stats */}
        {tasks.length > 0 && (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-8 rounded-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/50 dark:border-slate-700/50">
              <div className="text-3xl font-black text-emerald-600 mb-2">{tasks.filter(t => !t.completed).length}</div>
              <div className="text-slate-600 dark:text-slate-400 font-semibold">Active Tasks</div>
            </div>
            <div className="text-center p-8 rounded-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/50 dark:border-slate-700/50">
              <div className="text-3xl font-black text-blue-600 mb-2">{tasks.filter(t => t.completed).length}</div>
              <div className="text-slate-600 dark:text-slate-400 font-semibold">Completed</div>
            </div>
            <div className="text-center p-8 rounded-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/50 dark:border-slate-700/50">
              <div className="text-3xl font-black text-indigo-600 mb-2">{tasks.filter(t => t.priority === 'high').length}</div>
              <div className="text-slate-600 dark:text-slate-400 font-semibold">High Priority</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function App() {
  return (
    <TaskProvider>
      <AppContent />
    </TaskProvider>
  );
}

export default App;
