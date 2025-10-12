const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const noteSchema = new Schema({
  year: { type: Number, required: true },
  subject: { type: String, required: true },
  link: { type: String, required: true }
});

module.exports = mongoose.model('Note', noteSchema);
