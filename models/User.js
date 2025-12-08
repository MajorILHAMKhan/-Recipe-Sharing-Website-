const mongoose = require('mongoose');

const userSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    saved: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Recipe' }],
    submitted: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Recipe' }],
    
    bio: { type: String, default: '' },
    followers: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
