import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useFood } from '../context/FoodContext';
import './FoodManagement.css';

function FoodManagement() {
  const { foods, loading, error, deleteFood, fetchFoods } = useFood();
  const [deleting, setDeleting] = useState(null);
  const navigate = useNavigate();

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this food item?')) {
      setDeleting(id);
      const success = await deleteFood(id);
      setDeleting(null);
      if (success) {
        fetchFoods(); // Refresh the list
      }
    }
  };

  if (loading && foods.length === 0) {
    return (
      <div>
        <div className="page-header">
          <h1>Food Management</h1>
          <p>Manage your food items</p>
        </div>
        <div style={{ textAlign: 'center', padding: '40px' }}>Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1>Food Management</h1>
        <p>Manage your food items</p>
      </div>
      
      <div className="food-management-container">
        <Link to="/foods/add" className="add-food-btn">
          + Add New Food Item
        </Link>

        {error && (
          <div className="error-message">
            Error: {error}
          </div>
        )}

        {foods.length === 0 ? (
          <div className="empty-state">
            <p>No food items found. Add your first food item!</p>
          </div>
        ) : (
          <div className="foods-grid">
            {foods.map((food) => (
              <div key={food._id} className="food-card">
                <div className="food-image">
                  {food.image ? (
                    <img src={food.image} alt={food.name} />
                  ) : (
                    <div className="no-image">No Image</div>
                  )}
                </div>
                <div className="food-info">
                  <h3>{food.name}</h3>
                  <p className="food-category">{food.category}</p>
                  <p className="food-description">{food.description}</p>
                  <div className="food-pricing">
                    <span className="price">${food.price}</span>
                    {food.originalPrice > food.price && (
                      <span className="original-price">${food.originalPrice}</span>
                    )}
                  </div>
                  <div className="food-rating">
                    <span>⭐ {food.rating || 0}</span>
                    <span>({food.reviews || 0} reviews)</span>
                  </div>
                </div>
                <div className="food-actions">
                  <button
                    className="edit-btn"
                    onClick={() => navigate(`/foods/edit/${food._id}`)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(food._id)}
                    disabled={deleting === food._id}
                  >
                    {deleting === food._id ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default FoodManagement;
