const mongoose = require('mongoose');

/**
 * Destination Schema Definition for Travel Bucket List
 */
const destinationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a destination name'],
      trim: true,
      maxlength: [100, 'Destination name cannot be more than 100 characters']
    },
    country: {
      type: String,
      required: [true, 'Please provide a country'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
      maxlength: [1000, 'Description cannot be more than 1000 characters']
    },
    estimatedBudget: {
      type: Number,
      min: [0, 'Budget cannot be negative'],
      required: [true, 'Please provide an estimated budget']
    },
    currency: {
      type: String,
      default: 'USD',
      enum: ['USD', 'EUR', 'GBP', 'INR', 'AUD', 'CAD', 'JPY']
    },
    priority: {
      type: String,
      enum: ['High', 'Medium', 'Low'],
      default: 'Medium'
    },
    visited: {
      type: Boolean,
      default: false
    },
    visitedDate: {
      type: Date
    },
    category: {
      type: String,
      enum: ['Beach', 'Mountain', 'City', 'Adventure', 'Cultural', 'Historical', 'Nature', 'Other'],
      default: 'Other'
    },
    bestTimeToVisit: {
      type: String,
      trim: true
    },
    notes: {
      type: String,
      maxlength: [500, 'Notes cannot be more than 500 characters']
    },
    rating: {
      type: Number,
      min: [0, 'Rating must be at least 0'],
      max: [5, 'Rating cannot be more than 5'],
      default: 0
    },
    tags: [{
      type: String,
      trim: true
    }]
  },
  {
    timestamps: true, // Adds createdAt and updatedAt fields
    versionKey: false // Removes __v field
  }
);

// Index for faster queries
destinationSchema.index({ name: 1 });
destinationSchema.index({ country: 1 });
destinationSchema.index({ visited: 1 });
destinationSchema.index({ priority: 1 });

// Virtual field for budget display
destinationSchema.virtual('formattedBudget').get(function() {
  return `${this.currency} ${this.estimatedBudget.toLocaleString()}`;
});

// Instance method to mark as visited
destinationSchema.methods.markAsVisited = function(date = new Date()) {
  this.visited = true;
  this.visitedDate = date;
  return this.save();
};

// Static method to find by country
destinationSchema.statics.findByCountry = function(country) {
  return this.find({ country: new RegExp(country, 'i') });
};

module.exports = mongoose.model('Destination', destinationSchema);