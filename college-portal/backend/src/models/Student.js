const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  user: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
  rollNumber: {type: String, required: true, unique: true},
  course: {type: String},
  year: {type: Number},
  photo: {type: String}
});

module.exports = mongoose.model('Student', StudentSchema);
