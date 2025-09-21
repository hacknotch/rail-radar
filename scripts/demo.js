const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

async function runDemo() {
  console.log('🚂 Rail Radar Demo Starting...\n');

  try {
    // Check if backend is running
    console.log('1. Checking backend health...');
    const healthResponse = await axios.get(`${API_BASE}/health`);
    console.log('✅ Backend is running:', healthResponse.data.status);

    // Get initial train data
    console.log('\n2. Fetching initial train data...');
    const trainsResponse = await axios.get(`${API_BASE}/trains`);
    console.log(`✅ Found ${trainsResponse.data.length} trains:`);
    trainsResponse.data.forEach(train => {
      console.log(`   - ${train.name} (${train.type}) - Status: ${train.status}`);
    });

    // Get conflicts
    console.log('\n3. Checking for conflicts...');
    const conflictsResponse = await axios.get(`${API_BASE}/conflicts`);
    console.log(`✅ Found ${conflictsResponse.data.length} active conflicts`);

    // Get suggestions
    console.log('\n4. Checking for suggestions...');
    const suggestionsResponse = await axios.get(`${API_BASE}/suggestions`);
    console.log(`✅ Found ${suggestionsResponse.data.length} suggestions`);

    // Trigger a delay simulation
    console.log('\n5. Triggering delay simulation...');
    const delayResponse = await axios.post(`${API_BASE}/simulation/trigger`, {
      delayType: 'mechanical',
      trainId: 'T001',
      duration: 10
    });
    console.log('✅ Delay triggered:', delayResponse.data.message);

    // Wait a moment and check for conflicts again
    console.log('\n6. Waiting for conflict detection...');
    await new Promise(resolve => setTimeout(resolve, 3000));

    const conflictsAfterResponse = await axios.get(`${API_BASE}/conflicts`);
    console.log(`✅ Found ${conflictsAfterResponse.data.length} conflicts after delay`);

    const suggestionsAfterResponse = await axios.get(`${API_BASE}/suggestions`);
    console.log(`✅ Found ${suggestionsAfterResponse.data.length} suggestions after delay`);

    console.log('\n🎉 Demo completed successfully!');
    console.log('\nTo see the full system in action:');
    console.log('1. Run "npm run dev" to start frontend and backend');
    console.log('2. Run "npm run simulator" to start train simulation');
    console.log('3. Open http://localhost:3000 in your browser');

  } catch (error) {
    console.error('❌ Demo failed:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 Make sure the backend is running:');
      console.log('   cd backend && npm run dev');
    }
  }
}

runDemo();

