const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

// Test data
const testQuoteData = {
  fullName: 'John Doe',
  companyName: 'Test Company Ltd.',
  email: 'john.doe@testcompany.com',
  phone: '+1234567890',
  productType: 'broiler',
  quantity: '1000 birds',
  message: 'Looking for premium broiler chickens for export to Middle East. Please provide pricing and availability.'
};

const testContactData = {
  fullName: 'Jane Smith',
  email: 'jane.smith@example.com',
  subject: 'Partnership Inquiry',
  message: 'We are interested in establishing a long-term partnership for poultry supply. Please contact us to discuss terms.'
};

// Test functions
async function testHealthCheck() {
  try {
    console.log('🔍 Testing Health Check...');
    const response = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health Check Success:', response.data);
    return true;
  } catch (error) {
    console.error('❌ Health Check Failed:', error.message);
    return false;
  }
}

async function testQuoteSubmission() {
  try {
    console.log('\n📝 Testing Quote Submission...');
    const response = await axios.post(`${BASE_URL}/quote`, testQuoteData);
    console.log('✅ Quote Submission Success:', response.data);
    return response.data.data.id;
  } catch (error) {
    console.error('❌ Quote Submission Failed:', error.response?.data || error.message);
    return null;
  }
}

async function testContactSubmission() {
  try {
    console.log('\n📧 Testing Contact Submission...');
    const response = await axios.post(`${BASE_URL}/contact`, testContactData);
    console.log('✅ Contact Submission Success:', response.data);
    return response.data.data.id;
  } catch (error) {
    console.error('❌ Contact Submission Failed:', error.response?.data || error.message);
    return null;
  }
}

async function testGetQuotes() {
  try {
    console.log('\n📋 Testing Get Quotes...');
    const response = await axios.get(`${BASE_URL}/quotes?limit=5`);
    console.log('✅ Get Quotes Success:', {
      totalQuotes: response.data.pagination.totalQuotes,
      currentPage: response.data.pagination.currentPage,
      quotesReturned: response.data.data.length
    });
    return true;
  } catch (error) {
    console.error('❌ Get Quotes Failed:', error.response?.data || error.message);
    return false;
  }
}

async function testGetSingleQuote(quoteId) {
  if (!quoteId) {
    console.log('\n⏭️  Skipping Single Quote Test (no quote ID)');
    return false;
  }

  try {
    console.log('\n📄 Testing Get Single Quote...');
    const response = await axios.get(`${BASE_URL}/quote/${quoteId}`);
    console.log('✅ Get Single Quote Success:', {
      id: response.data.data._id,
      name: response.data.data.name,
      email: response.data.data.email,
      status: response.data.data.status
    });
    return true;
  } catch (error) {
    console.error('❌ Get Single Quote Failed:', error.response?.data || error.message);
    return false;
  }
}

async function testUpdateQuoteStatus(quoteId) {
  if (!quoteId) {
    console.log('\n⏭️  Skipping Update Status Test (no quote ID)');
    return false;
  }

  try {
    console.log('\n🔄 Testing Update Quote Status...');
    const response = await axios.put(`${BASE_URL}/quote/${quoteId}/status`, {
      status: 'contacted'
    });
    console.log('✅ Update Quote Status Success:', {
      id: response.data.data._id,
      newStatus: response.data.data.status
    });
    return true;
  } catch (error) {
    console.error('❌ Update Quote Status Failed:', error.response?.data || error.message);
    return false;
  }
}

async function testInvalidEndpoint() {
  try {
    console.log('\n🚫 Testing Invalid Endpoint...');
    await axios.get(`${BASE_URL}/invalid-endpoint`);
    console.log('❌ Invalid Endpoint Test Failed: Should have returned 404');
    return false;
  } catch (error) {
    if (error.response?.status === 404) {
      console.log('✅ Invalid Endpoint Test Success: Correctly returned 404');
      return true;
    } else {
      console.error('❌ Invalid Endpoint Test Failed:', error.message);
      return false;
    }
  }
}

// Main test runner
async function runAllTests() {
  console.log('🚀 Starting API Tests for Jadeed Poultry Backend\n');
  console.log('=' .repeat(60));

  const results = {
    total: 0,
    passed: 0,
    failed: 0
  };

  // Test 1: Health Check
  results.total++;
  if (await testHealthCheck()) {
    results.passed++;
  } else {
    results.failed++;
    console.log('\n🛑 Backend server is not running or not accessible.');
    console.log('Please make sure the backend server is started with: npm start');
    return;
  }

  // Test 2: Quote Submission
  results.total++;
  const quoteId = await testQuoteSubmission();
  if (quoteId) {
    results.passed++;
  } else {
    results.failed++;
  }

  // Test 3: Contact Submission
  results.total++;
  if (await testContactSubmission()) {
    results.passed++;
  } else {
    results.failed++;
  }

  // Test 4: Get Quotes
  results.total++;
  if (await testGetQuotes()) {
    results.passed++;
  } else {
    results.failed++;
  }

  // Test 5: Get Single Quote
  results.total++;
  if (await testGetSingleQuote(quoteId)) {
    results.passed++;
  } else {
    results.failed++;
  }

  // Test 6: Update Quote Status
  results.total++;
  if (await testUpdateQuoteStatus(quoteId)) {
    results.passed++;
  } else {
    results.failed++;
  }

  // Test 7: Invalid Endpoint
  results.total++;
  if (await testInvalidEndpoint()) {
    results.passed++;
  } else {
    results.failed++;
  }

  // Results Summary
  console.log('\n' + '=' .repeat(60));
  console.log('📊 TEST RESULTS SUMMARY');
  console.log('=' .repeat(60));
  console.log(`Total Tests: ${results.total}`);
  console.log(`✅ Passed: ${results.passed}`);
  console.log(`❌ Failed: ${results.failed}`);
  console.log(`Success Rate: ${((results.passed / results.total) * 100).toFixed(1)}%`);

  if (results.failed === 0) {
    console.log('\n🎉 All tests passed! Your backend is working perfectly.');
  } else {
    console.log('\n⚠️  Some tests failed. Please check the error messages above.');
  }

  console.log('\n📝 Next Steps:');
  console.log('1. Test the frontend forms at: http://localhost:3000/quote');
  console.log('2. Test the contact form at: http://localhost:3000/contact');
  console.log('3. Check MongoDB Atlas dashboard for saved data');
}

// Handle command line execution
if (require.main === module) {
  runAllTests().catch(error => {
    console.error('🚨 Test runner error:', error.message);
    process.exit(1);
  });
}

module.exports = {
  testHealthCheck,
  testQuoteSubmission,
  testContactSubmission,
  testGetQuotes,
  testGetSingleQuote,
  testUpdateQuoteStatus,
  testInvalidEndpoint,
  runAllTests
};
