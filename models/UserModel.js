const mongoose = require('mongoose');
const { Schema } = mongoose;

const userSchema = new Schema({
    uid: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    skills: {
        type: Array,
        required: true
    },
});

module.exports = mongoose.model('User', userSchema);