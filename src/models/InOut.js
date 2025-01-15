import mongoose from "mongoose";

const InOutSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // Fixed spelling of "required"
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
  remarks: {
    type: String,
    default: "", // Optional field
  },
});

// Define or reuse the model
const UserModel =  mongoose.models.InOut || mongoose.model("InOut", InOutSchema);

export default UserModel;
