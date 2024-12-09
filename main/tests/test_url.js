// import our express app. We will be passing this to supertest
var app = require('../index');
var request = require('supertest');

describe('Authentication Tests', function () {
    it('should login successfully', function (done) {
        request(app)
            .post('/login') // Change to match your route, e.g., '/signin' or '/login'
            .send({ email: '123@abc.com', password: '123' })
            .expect( {}, done)
    });
});
