import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Welcome to FoodDel</h1>
          <p>Order delicious food from the comfort of your home</p>
          <Link to="/menu" className="order-now-btn">Order Now</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;













