// Simple script to send a POST request to MongoDB
// Run with: node send-request.js

const foodData = {
  name: "Delicious Burger Combo",
  description: "Juicy burger with crispy fries and refreshing drink",
  category: "Fast Food",
  price: 299,
  originalPrice: 399,
  image: "https://example.com/burger.jpg",
  rating: 4.5,
  reviews: 120
};

async function sendRequest() {
  try {
    console.log('📤 Sending request to MongoDB...\n');
    console.log('Data to send:', foodData);
    console.log('\n');

    const response = await fetch('http://localhost:4000/api/foods', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(foodData),
    });

    const result = await response.json();
    
    if (response.ok) {
      console.log('✅ Success! Food item saved to MongoDB:');
      console.log(JSON.stringify(result, null, 2));
      console.log('\n📊 Collection name: foods');
      console.log('🆔 Food ID:', result._id || result.id);
    } else {
      console.log('❌ Error:', result);
    }
  } catch (error) {
    console.error('❌ Request failed:', error.message);
    console.log('\n💡 Make sure your server is running on http://localhost:4000');
    console.log('   Run: npm run server');
  }
}

sendRequest();
