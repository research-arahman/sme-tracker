# SME Task & Client Tracker

A clean, professional web app for small business owners to manage tasks and clients.  
Built with **React + Vite + Tailwind CSS**. Runs entirely in-browser with mock data — no backend required for the demo.

---

## Quick Start

```bash
cd sme-tracker
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

---

## Features

| Screen | What you can do |
|---|---|
| **Dashboard** | See total tasks, overdue tasks, active clients, and upcoming follow-ups at a glance |
| **Task Board** | Add tasks, assign to staff, set deadlines, mark complete, delete tasks |
| **Clients** | Add clients with sector, contact email, and follow-up date; overdue follow-ups are highlighted |

---

## Project Structure

```
src/
├── data/
│   ├── mockData.js     # Seed data and lookup lists (staff, sectors)
│   └── store.jsx       # In-memory state (React Context + useReducer)
├── components/
│   ├── Layout.jsx      # Sidebar navigation shell
│   ├── Dashboard.jsx   # Stats cards and quick-view tables
│   ├── TaskBoard.jsx   # Task columns + add-task form
│   └── ClientList.jsx  # Client cards + add-client form
├── App.jsx             # Page routing (state-based, no router library)
└── main.jsx            # App entry point — wraps everything in StoreProvider
```

---

## Connecting a Real Supabase Backend

The app is structured so that swapping in Supabase requires changes in **two files only**:

### 1. `src/data/mockData.js`

Keep the `STAFF` and `SECTORS` arrays (or move them to your database).  
Remove `initialTasks` and `initialClients` — Supabase will supply those.

### 2. `src/data/store.jsx`

Replace the `useReducer` approach with Supabase queries.  
A sketch of the migration:

```js
// Install: npm install @supabase/supabase-js
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

// Instead of reducer cases, call Supabase directly:

// READ
const { data: tasks } = await supabase.from('tasks').select('*');

// INSERT
await supabase.from('tasks').insert({ title, assignee, deadline, completed: false });

// UPDATE
await supabase.from('tasks').update({ completed: true }).eq('id', taskId);

// DELETE
await supabase.from('tasks').delete().eq('id', taskId);
```

Use `useState` + `useEffect` to load initial data, and call Supabase in each dispatch handler.  
The component files (`Dashboard.jsx`, `TaskBoard.jsx`, `ClientList.jsx`) do **not** need to change.

### Supabase Table Schema

```sql
-- Tasks table
create table tasks (
  id         bigint generated always as identity primary key,
  title      text not null,
  assignee   text not null,
  deadline   date not null,
  completed  boolean default false,
  created_at timestamptz default now()
);

-- Clients table
create table clients (
  id         bigint generated always as identity primary key,
  name       text not null,
  sector     text not null,
  contact    text not null,
  follow_up  date not null,
  created_at timestamptz default now()
);
```

### Environment Variables

Create a `.env` file in the project root:

```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

---

## Tech Stack

- **React 18** — component-based UI
- **Vite** — fast dev server and build tool
- **Tailwind CSS v3** — utility-first styling, no custom CSS needed
- **Supabase** (optional) — Postgres database + auto-generated REST API
