// App.jsx — root component: manages active page and wraps layout
import { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import TaskBoard from './components/TaskBoard';
import ClientList from './components/ClientList';

// Map page keys to components (no router library needed for a 3-page demo)
const PAGES = {
  dashboard: <Dashboard />,
  tasks:     <TaskBoard />,
  clients:   <ClientList />,
};

function App() {
  const [page, setPage] = useState('dashboard');

  return (
    <Layout activePage={page} onNavigate={setPage}>
      {PAGES[page]}
    </Layout>
  );
}

export default App;
