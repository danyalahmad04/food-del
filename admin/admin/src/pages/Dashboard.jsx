import { useFood } from '../context/FoodContext';

function Dashboard() {
  const { foods, loading } = useFood();

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome to the Admin Panel</p>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Foods</h3>
          <p>{loading ? '...' : foods.length}</p>
        </div>
        <div className="stat-card">
          <h3>Total Orders</h3>
          <p>-</p>
        </div>
        <div className="stat-card">
          <h3>Revenue</h3>
          <p>-</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
