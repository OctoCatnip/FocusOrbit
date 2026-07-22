// src/app/page.tsx
import { getDashboardData } from './actions';
import App from '../App';

export default async function Page() {
  // 1. Fetch initial data from PostgreSQL
  const { tasks, settings } = await getDashboardData();

  // 2. Render App component with initial DB state
  return (
    <App 
      initialTasks={tasks} 
      initialSettings={settings} 
    />
  );
}