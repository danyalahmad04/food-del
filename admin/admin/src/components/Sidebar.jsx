import { Link, useLocation } from 'react-router-dom';

function Sidebar() {
  const location = useLocation();

  return (
    <div className="sidebar">
      <h2>Admin Panel</h2>
      <nav>
        <ul>
          <li>
            <Link 
              to="/" 
              className={location.pathname === '/' ? 'active' : ''}
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link 
              to="/foods" 
              className={location.pathname === '/foods' ? 'active' : ''}
            >
              Food Management
            </Link>
          </li>
          <li>
            <Link 
              to="/orders" 
              className={location.pathname === '/orders' ? 'active' : ''}
            >
              Orders
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Sidebar;
