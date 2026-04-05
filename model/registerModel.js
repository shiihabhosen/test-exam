const mongoose = require('mongoose');
const {Schema} = require('mongoose');

const registrationSchema = new Schema({
    name: 'String',
    email: 'String',
    password: 'String'
})

module.exports = mongoose.model('Registration', registrationSchema)