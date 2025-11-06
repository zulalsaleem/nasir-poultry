const mongoose = require('mongoose');

// Define the Quote schema
const quoteSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please enter a valid email address'
    ]
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
    match: [
      /^[\+]?[1-9][\d]{0,15}$/,
      'Please enter a valid phone number'
    ]
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    trim: true,
    maxlength: [1000, 'Message cannot exceed 1000 characters']
  },
  date: {
    type: Date,
    default: Date.now
  },
  // Additional fields for better tracking
  companyName: {
    type: String,
    trim: true,
    maxlength: [200, 'Company name cannot exceed 200 characters']
  },
  productType: {
    type: String,
    enum: ['broiler', 'eggs', 'feed', 'hatchery', 'contact', 'other'],
    default: 'other'
  },
  quantity: {
    type: String,
    trim: true,
    maxlength: [100, 'Quantity cannot exceed 100 characters']
  },
  status: {
    type: String,
    enum: ['pending', 'contacted', 'quoted', 'closed'],
    default: 'pending'
  },
  ipAddress: {
    type: String,
    trim: true
  },
  userAgent: {
    type: String,
    trim: true
  }
}, {
  timestamps: true, // Adds createdAt and updatedAt fields
  collection: 'quotes' // Explicit collection name
});

// Add indexes for better query performance
quoteSchema.index({ email: 1 });
quoteSchema.index({ date: -1 });
quoteSchema.index({ status: 1 });

// Add a virtual field for formatted date
quoteSchema.virtual('formattedDate').get(function() {
  return this.date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
});

// Add a method to get quote summary
quoteSchema.methods.getSummary = function() {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    productType: this.productType,
    status: this.status,
    date: this.formattedDate
  };
};

// Add a static method to find recent quotes
quoteSchema.statics.findRecent = function(limit = 10) {
  return this.find({})
    .sort({ date: -1 })
    .limit(limit)
    .select('name email productType status date');
};

// Pre-save middleware to sanitize data
quoteSchema.pre('save', function(next) {
  // Remove any HTML tags from message for security
  if (this.message) {
    this.message = this.message.replace(/<[^>]*>/g, '');
  }
  
  // Capitalize first letter of name
  if (this.name) {
    this.name = this.name.charAt(0).toUpperCase() + this.name.slice(1).toLowerCase();
  }
  
  next();
});

// Export the Quote model
module.exports = mongoose.model('Quote', quoteSchema);
