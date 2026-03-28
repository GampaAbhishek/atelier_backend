import axios from 'axios';

const BASE_URL = 'http://localhost:3001';
let createdCustomerId: number;

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

async function runTests() {
  console.log('\n==========================================');
  console.log('Testing Customer API');
  console.log('==========================================\n');

  try {
    // 1. CREATE CUSTOMER
    console.log('1️⃣  CREATE CUSTOMER');
    console.log('-------------------------------------------');
    const createResponse = await api.post('/customers', {
      civilite: 'Mr',
      nom: 'Dupont',
      prenom: 'Jean',
      telephone: '0612345678',
      email: `jean.dupont.${Date.now()}@example.com`,
      adresse: '123 Rue de Paris',
      code_postal: '75001',
      ville: 'Paris',
      departement: '75',
      societe: 'Acme Corp',
      site_web: 'https://example.com',
      password: 'SecurePass123',
    });
    createdCustomerId = createResponse.data.id;
    console.log('✅ Created customer:', JSON.stringify(createResponse.data, null, 2));
    console.log('');

    // 2. GET ALL CUSTOMERS
    console.log('2️⃣  GET ALL CUSTOMERS');
    console.log('-------------------------------------------');
    const getAllResponse = await api.get('/customers', {
      params: { page: 1, limit: 10 },
    });
    console.log('✅ All customers:', JSON.stringify(getAllResponse.data, null, 2));
    console.log('');

    // 3. GET CUSTOMER BY ID
    console.log('3️⃣  GET CUSTOMER BY ID');
    console.log('-------------------------------------------');
    const getByIdResponse = await api.get(`/customers/${createdCustomerId}`);
    console.log('✅ Customer by ID:', JSON.stringify(getByIdResponse.data, null, 2));
    console.log('');

    // 4. UPDATE CUSTOMER (PATCH)
    console.log('4️⃣  UPDATE CUSTOMER (PATCH)');
    console.log('-------------------------------------------');
    const updateResponse = await api.patch(`/customers/${createdCustomerId}`, {
      telephone: '0687654321',
      ville: 'Lyon',
      societe: 'Updated Corp Inc',
    });
    console.log('✅ Updated customer:', JSON.stringify(updateResponse.data, null, 2));
    console.log('');

    // 5. SEARCH CUSTOMERS
    console.log('5️⃣  SEARCH CUSTOMERS');
    console.log('-------------------------------------------');
    const searchResponse = await api.get('/customers/search', {
      params: { q: 'Dupont', page: 1, limit: 10 },
    });
    console.log('✅ Search results:', JSON.stringify(searchResponse.data, null, 2));
    console.log('');

    // 6. CREATE ANOTHER CUSTOMER
    console.log('6️⃣  CREATE ANOTHER CUSTOMER');
    console.log('-------------------------------------------');
    const createResponse2 = await api.post('/customers', {
      civilite: 'Ms',
      nom: 'Martin',
      prenom: 'Sophie',
      telephone: '0698765432',
      email: `sophie.martin.${Date.now()}@example.com`,
      adresse: '456 Avenue Lyon',
      code_postal: '69000',
      ville: 'Lyon',
      departement: '69',
      societe: 'Tech Solutions',
      site_web: 'https://tech.com',
      password: 'Pass456',
    });
    console.log('✅ Created second customer:', JSON.stringify(createResponse2.data, null, 2));
    console.log('');

    // 7. GET CUSTOMER BY ID (second one)
    console.log('7️⃣  GET SECOND CUSTOMER');
    console.log('-------------------------------------------');
    const getByIdResponse2 = await api.get(`/customers/${createResponse2.data.id}`);
    console.log('✅ Second customer:', JSON.stringify(getByIdResponse2.data, null, 2));
    console.log('');

    // 8. DELETE FIRST CUSTOMER
    console.log('8️⃣  DELETE FIRST CUSTOMER');
    console.log('-------------------------------------------');
    const deleteResponse = await api.delete(`/customers/${createdCustomerId}`);
    console.log('✅ Deleted customer:', JSON.stringify(deleteResponse.data, null, 2));
    console.log('');

    // 9. GET ALL CUSTOMERS AFTER DELETE
    console.log('9️⃣  GET ALL CUSTOMERS AFTER DELETE');
    console.log('-------------------------------------------');
    const getAllResponse2 = await api.get('/customers', {
      params: { page: 1, limit: 10 },
    });
    console.log('✅ Remaining customers:', JSON.stringify(getAllResponse2.data, null, 2));
    console.log('');

    console.log('==========================================');
    console.log('✅ All tests completed successfully!');
    console.log('==========================================\n');
  } catch (error: any) {
    console.error('❌ Test failed:', error.response?.data || error.message);
    console.log('');
  }
}

runTests();
