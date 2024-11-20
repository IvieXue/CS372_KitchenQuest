const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// MongoDB URI from environment variables
const uri = process.env.MONGODB_URI;

async function connectToDatabase() {
    try {
        await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("Connected to MongoDB Atlas");
    } catch (error) {
        console.error("Failed to connect to MongoDB Atlas", error);
        throw error;
    }
}

// Define User Schema
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    userProfileImage: { type: String, default: '/images/place_holder_Image.png' }, // Default image path
});

// Hash password before saving
userSchema.pre('save', async function (next) {
    if (this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 10);
    }
    next();
});

// Verify password method
userSchema.methods.verifyPassword = async function (password) {
    return bcrypt.compare(password, this.password);
};

// Check if the model is already defined, to prevent overwriting
const User = mongoose.models.User || mongoose.model('User', userSchema); // Check if the model is already defined

module.exports = {
    connectToDatabase,
    User,  // Export the User model
};
