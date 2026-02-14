const mongoose = require('mongoose');

const AttendanceSchema = new mongoose.Schema({
  student: {type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true},
  course: {type: mongoose.Schema.Types.ObjectId, ref: 'Course'},
  date: {type: Date, default: Date.now},
  status: {type: String, enum: ['present','absent','leave'], required: true}
});

module.exports = mongoose.model('Attendance', AttendanceSchema);
