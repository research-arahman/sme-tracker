// Layout.jsx — sidebar navigation + main content shell
import { useState } from 'react';

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', icon: '📊' },
  { key: 'tasks',     label: 'Task Board', icon: '✅' },
  { key: 'clients',   label: 'Clients',    icon: '👥' },
];

export default function Layout({ children, activePage, onNavigate }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100">
      {/* ── Sidebar ── */}
      <aside
        className={`${
          sidebarOpen ? 'w-56' : 'w-16'
        } flex-shrink-0 bg-white border-r border-slate-200 flex flex-col transition-all duration-200`}
      >
        {/* Brand */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-slate-100">
          <span className="text-2xl">🏢</span>
          {sidebarOpen && (
            <span className="font-semibold text-slate-800 text-sm leading-tight">
              SME Tracker
            </span>
          )}
        </div>

        {/* Nav links */}
        <nav className="flex-1 py-4 space-y-1 px-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activePage === item.key
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {sidebarOpen && item.label}
            </button>
          ))}
        </nav>

        {/* Collapse toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="m-3 py-2 rounded-lg text-slate-400 hover:bg-slate-100 text-sm"
        >
          {sidebarOpen ? '◀ Collapse' : '▶'}
        </button>
      </aside>

      {/* ── Right column: header + page content ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header bar */}
        <header className="flex-shrink-0 bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-base font-semibold text-slate-800 leading-tight">
              SmartBiz AI Consultancy — SME Tracker
            </h1>
            <p className="text-xs text-slate-400 mt-0.5 font-medium tracking-wide">
              Demo build · Gemini CLI / Claude Code + Supabase stack
            </p>
          </div>
          {/* Status pill */}
          <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live Demo
          </span>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
