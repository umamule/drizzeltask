// Simple API test script
import axios from 'axios';

const API = axios.create({
  baseURL: "http://localhost:3000/api",
});

async function testAPIs() {
  try {
    console.log('Testing API endpoints...');
    
    // Test plants
    console.log('\n1. Testing /plants...');
    const plantsRes = await API.get("/plants");
    console.log('Plants response:', plantsRes.data);
    
    // Test departments by plant (if plants exist)
    if (plantsRes.data.data && plantsRes.data.data.length > 0) {
      const plantId = plantsRes.data.data[0].id;
      console.log('\n2. Testing /departments/by-plant?plantId=' + plantId);
      const deptRes = await API.get(`/departments/by-plant?plantId=${plantId}`);
      console.log('Departments response:', deptRes.data);
      
      // Test cost centers by department (if departments exist)
      if (deptRes.data.data && deptRes.data.data.length > 0) {
        const depId = deptRes.data.data[0].id;
        console.log('\n3. Testing /cost-centers/by-department?depId=' + depId);
        const costRes = await API.get(`/cost-centers/by-department?depId=${depId}`);
        console.log('Cost centers response:', costRes.data);
      }
    }
    
    console.log('\n✅ All API tests completed successfully!');
    
  } catch (error) {
    console.error('❌ API Test Error:', error.response?.data || error.message);
  }
}

testAPIs();
