import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Symptom from "./models/Symptom.js";
import BodyPart from "./models/BodyPart.js";
import Condition from "./models/Condition.js";
import Medicine from "./models/Medicine.js";
dotenv.config();
await connectDB();

const seedData = async () => {
  try {
    await BodyPart.deleteMany();
    await Condition.deleteMany();
    await Symptom.deleteMany();
    await Medicine.deleteMany();
await Symptom.insertMany([
  // Migraine
  { name: "Throbbing headache", condition: "Migraine" },
  { name: "Nausea", condition: "Migraine" },
  { name: "Sensitivity to light", condition: "Migraine" },

  // Sinus Infection
  { name: "Facial pain", condition: "Sinus Infection" },
  { name: "Blocked nose", condition: "Sinus Infection" },
  { name: "Fever", condition: "Sinus Infection" },

  // Gastritis
  { name: "Stomach pain", condition: "Gastritis" },
  { name: "Bloating", condition: "Gastritis" },
  { name: "Nausea", condition: "Gastritis" },
]);


    const bodyParts = await BodyPart.insertMany([
      { name: "Head", view: "front" },
      { name: "Chest", view: "front" },
      { name: "Abdomen", view: "front" },
      { name: "Upper Back", view: "back" },
      { name: "Lower Back", view: "back" },
    ]);

    await Condition.insertMany([
      {
        name: "Migraine",
        bodyPart: "Head",
        severity: "moderate",
        description: "Severe headache often with nausea",
      },
      {
        name: "Sinus Infection",
        bodyPart: "Head",
        severity: "mild",
        description: "Inflammation of sinus cavities",
      },
      {
        name: "Gastritis",
        bodyPart: "Abdomen",
        severity: "mild",
        description: "Stomach lining inflammation",
      },
      {
        name: "Back Pain",
        bodyPart: "Lower Back",
        severity: "moderate",
        description: "Pain in lower back muscles",
      },
    ]);
    await Medicine.insertMany([
  {
    condition: "influenza",
    medicines: ["Paracetamol", "Ibuprofen"],
    care: "Rest, fluids, and adequate sleep.",
    warning: "Seek medical care if fever persists more than 3 days."
  },
  {
    condition: "migraine",
    medicines: ["Paracetamol", "Ibuprofen"],
    care: "Rest in a dark, quiet room.",
    warning: "Consult a doctor if headaches become frequent."
  },
  {
    condition: "gastritis",
    medicines: ["Antacids"],
    care: "Avoid spicy food and eat small meals.",
    warning: "Seek medical help if pain is severe or persistent."
  }
]);

    console.log("Dummy data seeded successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
