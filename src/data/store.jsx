// ---------------------------------------------------------------------------
// store.jsx
// In-memory state management using React Context + useReducer.
//
// SUPABASE MIGRATION: Replace the reducer's read branches with Supabase
// SELECT queries and the write branches with INSERT/UPDATE calls. Keep
// the same action types so the UI components don't need to change.
// ---------------------------------------------------------------------------

import { createContext, useContext, useReducer } from 'react';
import { initialTasks, initialClients } from './mockData';

const StoreContext = createContext(null);

// Deterministic ID generator — replace with Supabase's auto-generated UUIDs
let nextId = 100;
const genId = () => ++nextId;

function reducer(state, action) {
  switch (action.type) {
    // ── Tasks ──────────────────────────────────────────────────────────────
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, { ...action.payload, id: genId(), completed: false }] };

    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.id ? { ...t, completed: !t.completed } : t
        ),
      };

    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.id) };

    // ── Clients ────────────────────────────────────────────────────────────
    case 'ADD_CLIENT':
      return { ...state, clients: [...state.clients, { ...action.payload, id: genId() }] };

    case 'DELETE_CLIENT':
      return { ...state, clients: state.clients.filter((c) => c.id !== action.id) };

    default:
      return state;
  }
}

// Wrap your app with <StoreProvider> to give all children access to state
export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, {
    tasks: initialTasks,
    clients: initialClients,
  });

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
}

// Hook — call this inside any component: const { state, dispatch } = useStore()
export function useStore() {
  return useContext(StoreContext);
}
