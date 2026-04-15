const mongoose = require('mongoose');

const admissionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  grade: {
    type: String,
    required: true
  },
  message: String
}, { timestamps: true });

module.exports = mongoose.model('Admission', admissionSchema);
