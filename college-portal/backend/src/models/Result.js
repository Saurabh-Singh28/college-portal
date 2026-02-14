const mongoose = require('mongoose');

const ResultSchema = new mongoose.Schema({
  student: {type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true},
  course: {type: mongoose.Schema.Types.ObjectId, ref: 'Course'},
  marks: Number,
  grade: String,
  semester: Number
});

module.exports = mongoose.model('Result', ResultSchema);
