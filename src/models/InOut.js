import mongoose from "mongoose";

const InOutSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    match: [/.+\@.+\..+/, 'Please enter a valid email']
  },
  time: {
    type: Date,
    default: Date.now,
  },
  msg: {
    type: String,
    required: true, // Message is required (can be empty string)
    trim: true,
    maxlength: 1000, // Limit message length
  },
  fileName: {
    type: String,
    trim: true,
  },
  filePath: {
    type: String,
    trim: true,
  },
  fileSize: {
    type: Number,
  },
  fileType: {
    type: String,
  }
}, {
  timestamps: true, // Adds createdAt and updatedAt automatically
});

// Add indexes for better query performance
InOutSchema.index({ email: 1 });
InOutSchema.index({ createdAt: -1 });

const InOut = mongoose.models.InOut || mongoose.model("InOut", InOutSchema);

export default InOut;