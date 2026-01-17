import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFood } from '../context/FoodContext';
import './AddFood.css';

function AddFood() {
  const navigate = useNavigate();
  const { fetchFoods } = useFood();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    originalPrice: '',
    image: ''
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [apiStatus, setApiStatus] = useState(null);

  // Check API connection on component mount
  useEffect(() => {
    const checkApiConnection = async () => {
      try {
        const response = await fetch('http://localhost:4000/');
        if (response.ok) {
          setApiStatus('connected');
        } else {
          setApiStatus('error');
        }
      } catch (error) {
        setApiStatus('error');
        console.error('API connection check failed:', error);
      }
    };
    checkApiConnection();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setMessage({ type: 'error', text: 'Image size should be less than 5MB. Please use a smaller image or use image URL instead.' });
        e.target.value = ''; // Reset file input
        return;
      }

      // Check file type
      if (!file.type.startsWith('image/')) {
        setMessage({ type: 'error', text: 'Please select a valid image file' });
        e.target.value = '';
        return;
      }

      // For preview, convert to base64
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        // Check if base64 string is too large (warning if > 500KB)
        if (base64String.length > 500000) {
          setMessage({ 
            type: 'error', 
            text: 'Image is too large. Please use an image URL instead, or compress the image before uploading.' 
          });
          e.target.value = '';
          return;
        }
        setImagePreview(base64String);
        // Store base64 for now (in production, upload to server first)
        setFormData(prev => ({
          ...prev,
          image: base64String // Base64 string
        }));
      };
      reader.onerror = () => {
        setMessage({ type: 'error', text: 'Error reading image file. Please try again.' });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUrlChange = (e) => {
    const url = e.target.value;
    setFormData(prev => ({
      ...prev,
      image: url
    }));
    if (url) {
      setImagePreview(url);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    // Validation
    if (!formData.name || !formData.description || !formData.category || 
        !formData.price || !formData.originalPrice || !formData.image) {
      setMessage({ type: 'error', text: 'Please fill in all required fields' });
      setLoading(false);
      return;
    }

    try {
      const foodData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        category: formData.category.trim(),
        price: parseFloat(formData.price),
        originalPrice: parseFloat(formData.originalPrice),
        image: formData.image.trim(),
        rating: 0,
        reviews: 0
      };

      // Validate numbers
      if (isNaN(foodData.price) || isNaN(foodData.originalPrice)) {
        setMessage({ type: 'error', text: 'Price and Original Price must be valid numbers' });
        setLoading(false);
        return;
      }

      console.log('Sending data to API:', {
        ...foodData,
        image: foodData.image.substring(0, 50) + '...' // Log only first 50 chars of image
      });

      const response = await fetch('http://localhost:4000/api/foods', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(foodData)
      });

      console.log('Response status:', response.status);

      let responseData;
      try {
        responseData = await response.json();
        console.log('Response data:', responseData);
      } catch (parseError) {
        console.error('Error parsing response:', parseError);
        const textResponse = await response.text();
        setMessage({ 
          type: 'error', 
          text: `Server error: ${response.status} - ${textResponse || 'Unknown error'}` 
        });
        setLoading(false);
        return;
      }

      if (response.ok) {
        setMessage({ type: 'success', text: 'Food item added successfully!' });
        // Refresh food list
        fetchFoods();
        // Reset form
        setFormData({
          name: '',
          description: '',
          category: '',
          price: '',
          originalPrice: '',
          image: ''
        });
        setImagePreview(null);
        // Redirect after 2 seconds
        setTimeout(() => {
          navigate('/foods');
        }, 2000);
      } else {
        const errorMessage = responseData.message || responseData.error || responseData || 'Failed to add food item';
        setMessage({ type: 'error', text: `Error: ${errorMessage}` });
        console.error('Error response:', responseData);
      }
    } catch (error) {
      console.error('Network error:', error);
      setMessage({ 
        type: 'error', 
        text: `Error: ${error.message || 'Failed to connect to server. Make sure the backend is running on port 4000.'}` 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-food-page">
      <div className="page-header">
        <h1>Add New Food Item</h1>
        <p>Create a new food item with photo and description</p>
      </div>

      <div className="add-food-container">
        {apiStatus === 'error' && (
          <div className="api-warning">
            ⚠️ Cannot connect to backend server. Make sure the backend is running on http://localhost:4000
          </div>
        )}
        <form onSubmit={handleSubmit} className="add-food-form">
          {/* Image Upload Section */}
          <div className="form-section image-section">
            <label className="section-label">Food Image</label>
            <p style={{ fontSize: '12px', color: '#666', marginBottom: '15px' }}>
              💡 Tip: For best results, use an image URL. File uploads are converted to base64 and may be slow for large images.
            </p>
            <div className="image-upload-area">
              {imagePreview ? (
                <div className="image-preview">
                  <img src={imagePreview} alt="Preview" />
                  <button
                    type="button"
                    className="remove-image-btn"
                    onClick={() => {
                      setImagePreview(null);
                      setFormData(prev => ({ ...prev, image: '' }));
                    }}
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="upload-placeholder">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                  </svg>
                  <p>Upload an image or enter URL</p>
                </div>
              )}
              
              <div className="image-input-group">
                <input
                  type="file"
                  id="image-file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="file-input"
                />
                <label htmlFor="image-file" className="file-input-label">
                  Choose File
                </label>
                <span className="input-divider">OR</span>
                <input
                  type="url"
                  name="image"
                  placeholder="Enter image URL"
                  value={formData.image}
                  onChange={handleImageUrlChange}
                  className="url-input"
                />
              </div>
            </div>
          </div>

          {/* Basic Information */}
          <div className="form-section">
            <label className="section-label">Basic Information</label>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Food Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., Chicken Burger"
                />
              </div>

              <div className="form-group">
                <label htmlFor="category">Category *</label>
                <input
                  type="text"
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., Burgers, Pizza, Drinks"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="description">Description *</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                rows="4"
                placeholder="Describe the food item..."
              ></textarea>
            </div>
          </div>

          {/* Pricing */}
          <div className="form-section">
            <label className="section-label">Pricing</label>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="price">Price *</label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                />
              </div>

              <div className="form-group">
                <label htmlFor="originalPrice">Original Price *</label>
                <input
                  type="number"
                  id="originalPrice"
                  name="originalPrice"
                  value={formData.originalPrice}
                  onChange={handleInputChange}
                  required
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                />
              </div>
            </div>
          </div>

          {/* Message Display */}
          {message.text && (
            <div className={`message ${message.type}`}>
              {message.text}
              {message.type === 'error' && (
                <div style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>
                  Tip: Make sure your backend server is running on http://localhost:4000
                </div>
              )}
            </div>
          )}

          {/* Submit Button */}
          <div className="form-actions">
            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading ? 'Adding...' : 'Add Food Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddFood;
