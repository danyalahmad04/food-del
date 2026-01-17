import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FoodProvider } from './context/FoodContext';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import FoodManagement from './pages/FoodManagement';
import AddFood from './pages/AddFood';
import Orders from './pages/Orders';
import './App.css';

function App() {
  return (
    <FoodProvider>
      <Router>
        <div className="App">
          <Sidebar />
          <div className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/foods" element={<FoodManagement />} />
              <Route path="/foods/add" element={<AddFood />} />
              <Route path="/orders" element={<Orders />} />
            </Routes>
          </div>
        </div>
      </Router>
    </FoodProvider>
  );
}

export default App