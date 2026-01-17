import { createContext, useContext, useState, useEffect } from 'react';

const FoodContext = createContext();

export const useFood = () => {
  const context = useContext(FoodContext);
  if (!context) {
    throw new Error('useFood must be used within a FoodProvider');
  }
  return context;
};

const API_URL = 'http://localhost:4000/api/foods';

export const FoodProvider = ({ children }) => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all foods
  const fetchFoods = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (response.ok) {
        const data = await response.json();
        setFoods(data);
      } else {
        throw new Error('Failed to fetch foods');
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching foods:', err);
    } finally {
      setLoading(false);
    }
  };

  // Delete food
  const deleteFood = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        setFoods(foods.filter(food => food._id !== id));
        return true;
      } else {
        throw new Error('Failed to delete food');
      }
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  // Fetch foods on mount
  useEffect(() => {
    fetchFoods();
  }, []);

  const value = {
    foods,
    loading,
    error,
    fetchFoods,
    deleteFood
  };

  return <FoodContext.Provider value={value}>{children}</FoodContext.Provider>;
};
