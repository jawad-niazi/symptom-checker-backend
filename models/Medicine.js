import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema({
  condition: {
    type: String,
    required: true,
  },
  medicines: {
    type: [String],
    default: [],
  },
  care: {
    type: String,
  },
  warning: {
    type: String,
  },
});

export default mongoose.model("Medicine", medicineSchema);
