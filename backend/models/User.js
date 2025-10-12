const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
  username: { type: String, required: true, unique: true },
  gmail: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  year: { type: Number, required: function() { return this.role !== 'admin'; } }, // year only for students
  role: { type: String, default: 'student' } // 'admin' or 'student'
});

module.exports = mongoose.model('User', userSchema);
