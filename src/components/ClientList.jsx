// ClientList.jsx — manage client records with follow-up tracking
import { useState } from 'react';
import { useStore } from '../data/store';
import { SECTORS } from '../data/mockData';

// Badge colour based on how soon the follow-up is
function FollowUpBadge({ date, today }) {
  const isPast   = date < today;
  const isToday  = date === today;
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
      isPast  ? 'bg-red-100 text-red-600'
      : isToday ? 'bg-amber-100 text-amber-700'
      : 'bg-teal-50 text-teal-600'
    }`}>
      {isPast ? '⚠ ' : isToday ? '📅 ' : ''}{date}
    </span>
  );
}

// A single client card
function ClientCard({ client, today, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 flex flex-col gap-2 group relative">
      <button
        onClick={() => onDelete(client.id)}
        className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-400 text-xl leading-none transition-opacity"
        title="Remove client"
      >
        ×
      </button>

      <div className="flex items-start justify-between pr-6">
        <div>
          <p className="font-semibold text-slate-800 text-sm">{client.name}</p>
          <span className="inline-block mt-1 text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full font-medium">
            {client.sector}
          </span>
        </div>
      </div>

      <a
        href={`mailto:${client.contact}`}
        className="text-xs text-slate-400 hover:text-indigo-600 truncate transition-colors"
      >
        ✉ {client.contact}
      </a>

      <div className="flex items-center justify-between mt-1">
        <span className="text-xs text-slate-400">Follow-up:</span>
        <FollowUpBadge date={client.followUp} today={today} />
      </div>
    </div>
  );
}

// Form to add a new client
function AddClientForm({ onAdd }) {
  const blank = { name: '', sector: SECTORS[0], contact: '', followUp: '' };
  const [form, setForm] = useState(blank);
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim())    { setError('Client name is required.');       return; }
    if (!form.contact.trim()) { setError('Contact email is required.');     return; }
    if (!form.followUp)       { setError('Please set a follow-up date.');   return; }
    onAdd(form);
    setForm(blank);
    setError('');
  }

  return (
    <form onSubmit={handleSubmit} className="bg-slate-50 border border-slate-200 rounded-xl p-4 mt-6">
      <h3 className="text-sm font-semibold text-slate-600 mb-3">Add New Client</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          placeholder="Client / company name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <select
          className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          value={form.sector}
          onChange={(e) => setForm({ ...form, sector: e.target.value })}
        >
          {SECTORS.map((s) => <option key={s}>{s}</option>)}
        </select>
        <input
          type="email"
          className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          placeholder="Contact email"
          value={form.contact}
          onChange={(e) => setForm({ ...form, contact: e.target.value })}
        />
        <input
          type="date"
          className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          value={form.followUp}
          onChange={(e) => setForm({ ...form, followUp: e.target.value })}
        />
        <button
          type="submit"
          className="sm:col-span-2 bg-indigo-600 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-indigo-700 transition-colors"
        >
          + Add Client
        </button>
      </div>
      {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
    </form>
  );
}

export default function ClientList() {
  const { state, dispatch } = useStore();
  const today = new Date().toISOString().split('T')[0];

  // Sort: overdue first, then by follow-up date ascending
  const sorted = [...state.clients].sort((a, b) => a.followUp.localeCompare(b.followUp));

  const add    = (payload) => dispatch({ type: 'ADD_CLIENT', payload });
  const remove = (id)      => dispatch({ type: 'DELETE_CLIENT', id });

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-1">Clients</h1>
      <p className="text-slate-500 text-sm mb-6">
        {state.clients.length} active client{state.clients.length !== 1 ? 's' : ''}
      </p>

      {state.clients.length === 0 ? (
        <p className="text-slate-400 text-sm">No clients yet — add one below.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sorted.map((c) => (
            <ClientCard key={c.id} client={c} today={today} onDelete={remove} />
          ))}
        </div>
      )}

      <AddClientForm onAdd={add} />
    </div>
  );
}
