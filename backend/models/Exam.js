const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const examSchema = new Schema({
  year: { type: Number, required: true },
  subject: { type: String, required: true },
  date: { type: String, required: true }
});

module.exports = mongoose.model('Exam', examSchema);
