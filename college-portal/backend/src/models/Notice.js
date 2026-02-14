const mongoose = require('mongoose');

const NoticeSchema = new mongoose.Schema({
  title: String,
  content: String,
  files: [String],
  author: {type: mongoose.Schema.Types.ObjectId, ref: 'User'},
  createdAt: {type: Date, default: Date.now}
});

module.exports = mongoose.model('Notice', NoticeSchema);
