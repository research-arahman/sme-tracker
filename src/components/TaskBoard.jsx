// TaskBoard.jsx — add tasks, assign staff, set deadlines, mark complete
import { useState } from 'react';
import { useStore } from '../data/store';
import { STAFF } from '../data/mockData';

// A single task row with toggle + delete
function TaskRow({ task, today, onToggle, onDelete }) {
  const overdue = !task.completed && task.deadline < today;

  return (
    <li
      className={`flex items-center gap-3 p-3 rounded-lg transition-colors group border-l-4 ${
        overdue
          ? 'border-l-red-500 bg-red-50 hover:bg-red-100'
          : 'border-l-transparent hover:bg-slate-50'
      }`}
    >
      {/* Completion checkbox */}
      <button
        onClick={() => onToggle(task.id)}
        className={`w-5 h-5 flex-shrink-0 rounded border-2 flex items-center justify-center transition-colors ${
          task.completed
            ? 'bg-indigo-500 border-indigo-500 text-white'
            : overdue
            ? 'border-red-300 hover:border-red-500'
            : 'border-slate-300 hover:border-indigo-400'
        }`}
      >
        {task.completed && '✓'}
      </button>

      {/* Task info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <p className={`text-sm font-medium truncate ${task.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
            {task.title}
          </p>
          {overdue && (
            <span className="flex-shrink-0 text-[10px] font-bold tracking-widest uppercase px-1.5 py-0.5 rounded bg-red-500 text-white leading-none">
              Overdue
            </span>
          )}
        </div>
        <p className="text-xs text-slate-400 mt-0.5">
          Assigned to <span className="font-medium text-slate-500">{task.assignee}</span>
        </p>
      </div>

      {/* Deadline */}
      <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${
        task.completed
          ? 'bg-green-100 text-green-600'
          : overdue
          ? 'bg-red-100 text-red-600'
          : 'bg-slate-100 text-slate-500'
      }`}>
        {task.completed ? 'Done' : task.deadline}
      </span>

      {/* Delete — only visible on hover */}
      <button
        onClick={() => onDelete(task.id)}
        className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-400 text-lg leading-none transition-opacity"
        title="Remove task"
      >
        ×
      </button>
    </li>
  );
}

// The form to add a new task
function AddTaskForm({ onAdd }) {
  const blank = { title: '', assignee: STAFF[0], deadline: '' };
  const [form, setForm] = useState(blank);
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) { setError('Please enter a task title.'); return; }
    if (!form.deadline)      { setError('Please set a deadline.');     return; }
    onAdd(form);
    setForm(blank);
    setError('');
  }

  return (
    <form onSubmit={handleSubmit} className="bg-slate-50 border border-slate-200 rounded-xl p-4 mt-4">
      <h3 className="text-sm font-semibold text-slate-600 mb-3">Add New Task</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input
          className="sm:col-span-3 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          placeholder="Task title…"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <select
          className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          value={form.assignee}
          onChange={(e) => setForm({ ...form, assignee: e.target.value })}
        >
          {STAFF.map((s) => <option key={s}>{s}</option>)}
        </select>
        <input
          type="date"
          className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          value={form.deadline}
          onChange={(e) => setForm({ ...form, deadline: e.target.value })}
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-indigo-700 transition-colors"
        >
          + Add Task
        </button>
      </div>
      {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
    </form>
  );
}

export default function TaskBoard() {
  const { state, dispatch } = useStore();
  const today = new Date().toISOString().split('T')[0];

  // Split tasks into two columns for a cleaner board feel
  const pending   = state.tasks.filter((t) => !t.completed);
  const completed = state.tasks.filter((t) => t.completed);

  const toggle = (id) => dispatch({ type: 'TOGGLE_TASK', id });
  const remove = (id) => dispatch({ type: 'DELETE_TASK', id });
  const add    = (payload) => dispatch({ type: 'ADD_TASK', payload });

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-1">Task Board</h1>
      <p className="text-slate-500 text-sm mb-6">
        {pending.length} pending · {completed.length} completed
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending column */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-base font-semibold text-slate-700 mb-3">
            In Progress
            <span className="ml-2 text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
              {pending.length}
            </span>
          </h2>
          <ul className="space-y-1">
            {pending.length === 0 && (
              <p className="text-slate-400 text-sm py-2">No pending tasks.</p>
            )}
            {pending.map((t) => (
              <TaskRow key={t.id} task={t} today={today} onToggle={toggle} onDelete={remove} />
            ))}
          </ul>
        </div>

        {/* Completed column */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-base font-semibold text-slate-700 mb-3">
            Completed
            <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
              {completed.length}
            </span>
          </h2>
          <ul className="space-y-1">
            {completed.length === 0 && (
              <p className="text-slate-400 text-sm py-2">Nothing completed yet.</p>
            )}
            {completed.map((t) => (
              <TaskRow key={t.id} task={t} today={today} onToggle={toggle} onDelete={remove} />
            ))}
          </ul>
        </div>
      </div>

      <AddTaskForm onAdd={add} />
    </div>
  );
}
