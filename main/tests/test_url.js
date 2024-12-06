const request = require('supertest');
const app = require('../index'); // Ensure this path matches your app file

// Simulate User model
const { User } = require('../app/models/Database');
User.findOne = async (query) => {
    if (query.email === '123@abc') {
        return {
            email: '123@abc',
            verifyPassword: async (password) => password === '123',
        };
    }
    return null;
};

describe('LocalStrategy Authentication', () => {
    it('should authenticate valid user', (done) => {
        request(app)
            .post('/login')
            .send({ email: '123@abc', password: '123' })
            .expect(200)
            .expect((res) => {
                expect(res.body.message).toBe('Login successful');
            })
            .end(done);
    });

    it('should fail when email does not exist', (done) => {
        request(app)
            .post('/login')
            .send({ email: 'nonexistent@abc', password: '123' })
            .expect(401)
            .expect((res) => {
                expect(res.body.message).toBe('Email or Password is incorrect. Try again or signUp.');
            })
            .end(done);
    });

    it('should fail when password is incorrect', (done) => {
        request(app)
            .post('/login')
            .send({ email: '123@abc', password: 'wrongpassword' })
            .expect(401)
            .expect((res) => {
                expect(res.body.message).toBe('Email or Password is incorrect. Try again or signUp.');
            })
            .end(done);
    });

    it('should handle database errors gracefully', (done) => {
        User.findOne = async () => {
            throw new Error('Database error');
        };

        request(app)
            .post('/login')
            .send({ email: '123@abc', password: '123' })
            .expect(500)
            .expect((res) => {
                expect(res.body.message).toBe('An unexpected error occurred.');
            })
            .end(done);
    });
});
