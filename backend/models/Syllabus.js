const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const syllabusSchema = new Schema({
  year: { type: Number, required: true },
  subject: { type: String, required: true },
  topics: { type: [String], default: [] }
});

module.exports = mongoose.model('Syllabus', syllabusSchema);
