const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  name: String,
  contact: String,
  description: String,
  location: String,
  latitude: Number,
  longitude: Number,
  photoUrl: String,
  date: { type: Date, default: Date.now },
  status: { type: String, default: 'Pending' }
});

module.exports = mongoose.model('Report', reportSchema);