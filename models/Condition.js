import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema({
  name: String,
  brandName: String,
  note: String,
  note_ur: String, // ✅ ADD
});

const treatmentSchema = new mongoose.Schema({
  medicines: [medicineSchema],
  homeCare: [String],
  homeCare_ur: [String], // ✅ ADD
  seeDoctor: Boolean,
  warning: String,
  warning_ur: String, // ✅ ADD
});

const conditionSchema = new mongoose.Schema({
  bodyPart: {
    type: String,
    required: true,
  },
  disease: {
    common: { type: String, required: true },
    common_ur: String, // ✅ ADD
    medical: { type: String, required: true },
    medical_ur: String, // ✅ ADD
  },
  severity: {
    type: String,
    enum: ["Mild", "Moderate", "Severe"],
    required: true,
  },
  severity_ur: String, // ✅ ADD

  symptoms: [String],
  symptoms_ur: [String], // ✅ ADD

  treatment: treatmentSchema,
});
export default mongoose.model("Condition", conditionSchema);
