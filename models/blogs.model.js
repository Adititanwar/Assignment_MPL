const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  body: {
    type: String,
    required: true,
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  comments:{
    type: mongoose.Schema.Types.ObjectId,
    ref : 'User',
  }
}, { timestamps: true });

module.exports = mongoose.model('Blog', blogSchema);