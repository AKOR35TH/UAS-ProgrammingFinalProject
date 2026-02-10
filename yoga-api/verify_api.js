const axios = require('axios');
require('dotenv').config();

const API_BASE_URL = 'http://localhost:3333';

class APIVerification {
    constructor() {
        this.token = null;
        this.testResults = [];
    }

    async testHealthCheck() {
        try {
            console.log('🔍 Testing health check...');
            const response = await axios.get(`${API_BASE_URL}/health`);

            if (response.status === 200 && response.data.status === 'healthy') {
                this.logSuccess('Health check passed');
                return true;
            } else {
                console.log('Health check response:', response.status, response.data);
            }
        } catch (error) {
            this.logError('Health check failed', error.message);
            return false;
        }
    }

    async testUserRegistration() {
        try {
            console.log('📝 Testing user registration...');

            const userData = {
                name: "Test User",
                email: `test${Date.now()}@example.com`,
                password: "Test123!"
            };

            const response = await axios.post(`${API_BASE_URL}/users`, userData);

            if (response.status === 201 && response.data.success) {
                this.logSuccess('User registration passed');
                this.testUser = response.data.data;
                return true;
            } else {
                console.log('Registration response:', response.status, response.data);
            }
        } catch (error) {
            this.logError('User registration failed', error.response?.data?.error || error.message);
            return false;
        }
    }

    async testLogin() {
        try {
            console.log('🔑 Testing login...');

            const loginData = {
                email: this.testUser ? this.testUser.email : "test@example.com",
                password: "Test123!"
            };

            const response = await axios.post(`${API_BASE_URL}/sessions`, loginData);

            if (response.status === 200 && response.data.success) {
                this.token = response.data.data.token;
                this.logSuccess('Login passed');
                return true;
            }
        } catch (error) {
            this.logError('Login failed', error.response?.data?.error || error.message);
            return false;
        }
    }

    async testProtectedRoute() {
        try {
            console.log('🛡️ Testing protected route...');

            if (!this.token) {
                this.logError('No token available for protected route test');
                return false;
            }

            const response = await axios.get(`${API_BASE_URL}/users`, {
                headers: {
                    'Authorization': `Bearer ${this.token}`
                }
            });

            if (response.status === 200 && response.data.success) {
                this.logSuccess('Protected route access passed');
                return true;
            }
        } catch (error) {
            this.logError('Protected route access failed', error.response?.data?.error || error.message);
            return false;
        }
    }

    async runAllTests() {
        console.log('🚀 Starting API verification tests...\n');

        const tests = [
            { name: 'Health Check', method: this.testHealthCheck.bind(this) },
            { name: 'User Registration', method: this.testUserRegistration.bind(this) },
            { name: 'User Login', method: this.testLogin.bind(this) },
            { name: 'Protected Route', method: this.testProtectedRoute.bind(this) }
        ];

        for (const test of tests) {
            const result = await test.method();
            this.testResults.push({
                test: test.name,
                passed: result,
                timestamp: new Date().toISOString()
            });
        }

        this.displayResults();
    }

    logSuccess(message) {
        console.log(`✅ ${message}`);
    }

    logError(message, details = '') {
        console.log(`❌ ${message}`);
        if (details) console.log(`   Details: ${details}`);
    }

    displayResults() {
        console.log('\n📊 Test Results Summary:');
        console.log('='.repeat(40));

        this.testResults.forEach(result => {
            const status = result.passed ? '✅ PASSED' : '❌ FAILED';
            console.log(`${status} - ${result.test}`);
        });

        const passedCount = this.testResults.filter(r => r.passed).length;
        const totalCount = this.testResults.length;

        console.log('='.repeat(40));
        console.log(`🎯 Total: ${passedCount}/${totalCount} tests passed`);

        if (passedCount === totalCount) {
            console.log('\n🎉 All tests passed! API is working correctly.');
        } else {
            console.log('\n⚠️ Some tests failed. Check the logs above for details.');
        }
    }
}

// Run verification if script is executed directly
if (require.main === module) {
    const verifier = new APIVerification();

    // Check if server is running
    setTimeout(async () => {
        await verifier.runAllTests();
    }, 2000); // Wait 2 seconds for server to start
}

module.exports = APIVerification;