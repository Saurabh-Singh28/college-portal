const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  code: {type: String, required: true, unique: true},
  title: {type: String, required: true},
  description: String,
  credits: Number
});

module.exports = mongoose.model('Course', CourseSchema);
