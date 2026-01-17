// Get all foods from MongoDB
// Run with: node get-all-foods.js

async function getAllFoods() {
  try {
    console.log('📥 Fetching all foods from MongoDB...\n');
    
    const response = await fetch('http://localhost:4000/api/foods');
    const foods = await response.json();
    
    if (response.ok) {
      console.log(`✅ Found ${foods.length} food item(s) in database:\n`);
      console.log(JSON.stringify(foods, null, 2));
    } else {
      console.log('❌ Error:', foods);
    }
  } catch (error) {
    console.error('❌ Request failed:', error.message);
    console.log('\n💡 Make sure your server is running on http://localhost:4000');
  }
}

getAllFoods();
