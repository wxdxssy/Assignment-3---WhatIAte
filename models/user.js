// ### Load Mongoose to define authenticated user records.
let mongoose = require('mongoose');

// ### Store the provider identity and name shown in the navigation.
let userSchema = new mongoose.Schema({
  provider: {
    type: String,
    required: true,
    enum: ['google', 'github']
  },

  providerId: {
    type: String,
    required: true
  },

  displayName: {
    type: String,
    required: true
  }
});

// ### Prevent duplicate records for the same provider account.
userSchema.index(
  { provider: 1, providerId: 1 },
  { unique: true }
);

// ### Export the model using the users collection.
module.exports = mongoose.model('User', userSchema, 'users');