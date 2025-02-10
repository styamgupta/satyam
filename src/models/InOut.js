import mongoose from "mongoose";

const InOutSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',  // Reference to User model
    required: true,
  },
  time: {
    type: Date,
    default: Date.now, // Use function reference, not invocation
  },
  type: {
    type: String,
    enum: ["In", "Out"], // Valid options are "In" and "Out"
    required: true,
  },
  amount: {
    type: Number, // Amount of payment
    required: true,
    min: 0, // Amount cannot be negative
  },
  
});

// Define or reuse the model
const UserModel =  mongoose.models.InOut || mongoose.model("InOut", InOutSchema);

export default UserModel;
