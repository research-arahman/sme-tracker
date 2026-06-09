// Dashboard.jsx — high-level stats for the SME owner at a glance
import { useStore } from '../data/store';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer,
} from 'recharts';

function StatCard({ label, value, sub, color }) {
  return (
    <div className={`bg-white rounded-xl p-5 shadow-sm border-l-4 ${color}`}>
      <p className="text-sm text-slate-500 font-medium">{label}</p>
      <p className="text-4xl font-bold text-slate-800 mt-1">{value}</p>
      {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
    </div>
  );
}

export default function Dashboard() {
  const { state } = useStore();
  const today = new Date().toISOString().split('T')[0];

  const totalTasks    = state.tasks.length;
  const completedTasks = state.tasks.filter((t) => t.completed).length;
  const pendingTasks  = totalTasks - completedTasks;

  // A task is overdue if its deadline has passed and it isn't completed
  const overdueTasks  = state.tasks.filter(
    (t) => !t.completed && t.deadline < today
  ).length;

  const activeClients = state.clients.length;

  // Clients with a follow-up date today or in the past
  const followUpDue = state.clients.filter((c) => c.followUp <= today).length;

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-1">Dashboard</h1>
      <p className="text-slate-500 text-sm mb-6">Welcome back — here's your business snapshot.</p>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total Tasks"
          value={totalTasks}
          sub={`${completedTasks} completed`}
          color="border-indigo-400"
        />
        <StatCard
          label="Pending Tasks"
          value={pendingTasks}
          sub="awaiting completion"
          color="border-amber-400"
        />
        <StatCard
          label="Overdue Tasks"
          value={overdueTasks}
          sub="deadline passed"
          color={overdueTasks > 0 ? 'border-red-500' : 'border-green-400'}
        />
        <StatCard
          label="Active Clients"
          value={activeClients}
          sub={`${followUpDue} follow-up due`}
          color="border-teal-400"
        />
      </div>

      {/* Assignee chart — full width */}
      <div className="mb-6">
        <TasksByAssigneeChart tasks={state.tasks} />
      </div>

      {/* Quick-view tables side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentTasks tasks={state.tasks} today={today} />
        <UpcomingFollowUps clients={state.clients} today={today} />
      </div>
    </div>
  );
}

// Grouped bar chart: pending / completed / overdue per staff member
function TasksByAssigneeChart({ tasks }) {
  // Collect every unique assignee name from the task list
  const assignees = [...new Set(tasks.map((t) => t.assignee))];
  const today = new Date().toISOString().split('T')[0];

  const data = assignees.map((name) => {
    const mine = tasks.filter((t) => t.assignee === name);
    return {
      name,
      Completed: mine.filter((t) => t.completed).length,
      Pending:   mine.filter((t) => !t.completed && t.deadline >= today).length,
      Overdue:   mine.filter((t) => !t.completed && t.deadline < today).length,
    };
  });

  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <h2 className="text-base font-semibold text-slate-700 mb-1">Tasks by Assignee</h2>
      <p className="text-xs text-slate-400 mb-4">Workload breakdown across your team</p>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barCategoryGap="30%" barGap={3}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 12, fill: '#64748b' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
            width={24}
          />
          <Tooltip
            contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }}
            cursor={{ fill: '#f8fafc' }}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }}
          />
          <Bar dataKey="Completed" fill="#6366f1" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Pending"   fill="#fbbf24" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Overdue"   fill="#ef4444" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// Shows the 5 most recent incomplete tasks
function RecentTasks({ tasks, today }) {
  const pending = tasks.filter((t) => !t.completed).slice(0, 5);
  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <h2 className="text-base font-semibold text-slate-700 mb-4">Pending Tasks</h2>
      {pending.length === 0 ? (
        <p className="text-slate-400 text-sm">All tasks completed 🎉</p>
      ) : (
        <ul className="space-y-1">
          {pending.map((t) => {
            const overdue = t.deadline < today;
            return (
              <li
                key={t.id}
                className={`flex items-center justify-between text-sm px-2 py-1.5 rounded-lg border-l-4 ${
                  overdue
                    ? 'border-l-red-500 bg-red-50'
                    : 'border-l-transparent'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-slate-700 truncate">{t.title}</span>
                  {overdue && (
                    <span className="flex-shrink-0 text-[10px] font-bold tracking-widest uppercase px-1.5 py-0.5 rounded bg-red-500 text-white leading-none">
                      Overdue
                    </span>
                  )}
                </div>
                <span className={`flex-shrink-0 text-xs px-2 py-0.5 rounded-full font-medium ml-2 ${
                  overdue ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-500'
                }`}>
                  {t.deadline}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

// Shows clients whose follow-up date is today or earlier
function UpcomingFollowUps({ clients, today }) {
  const due = clients.filter((c) => c.followUp <= today);
  const upcoming = clients.filter((c) => c.followUp > today).slice(0, 3);
  const display = [...due, ...upcoming].slice(0, 5);

  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <h2 className="text-base font-semibold text-slate-700 mb-4">Client Follow-Ups</h2>
      {display.length === 0 ? (
        <p className="text-slate-400 text-sm">No follow-ups scheduled.</p>
      ) : (
        <ul className="space-y-2">
          {display.map((c) => {
            const isDue = c.followUp <= today;
            return (
              <li key={c.id} className="flex items-center justify-between text-sm">
                <span className="text-slate-700">{c.name}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  isDue ? 'bg-amber-100 text-amber-700' : 'bg-teal-50 text-teal-600'
                }`}>
                  {isDue ? '📅 Due now' : c.followUp}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
