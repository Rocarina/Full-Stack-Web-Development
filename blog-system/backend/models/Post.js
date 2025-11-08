const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a title'],
      trim: true,
      maxlength: [100, 'Title cannot be more than 100 characters']
    },
    content: {
      type: String,
      required: [true, 'Please add content'],
    },
    author: {
      type: String,
      required: [true, 'Please add an author name'],
      trim: true
    },
    category: {
      type: String,
      default: 'General',
      enum: ['Technology', 'Lifestyle', 'Travel', 'Food', 'General']
    },
    published: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true // Adds createdAt and updatedAt automatically
  }
);

module.exports = mongoose.model('Post', postSchema);