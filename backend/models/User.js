const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['Admin', 'Level 1', 'Level 2', 'Guest'], default: 'Guest' }
});

module.exports = mongoose.model('User', userSchema);