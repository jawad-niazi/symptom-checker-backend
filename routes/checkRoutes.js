import express from "express";
import Condition from "../models/Condition.js";
import { evaluateSymptoms } from "../services/ruleEngine.js";
 
const router = express.Router();
 
router.post("/", async (req, res) => {
  try {
    const { bodyParts, symptoms } = req.body; // bodyParts = array
 
    // Format: "left-shoulder" → "Left Shoulder"
    const formatted = bodyParts.map(p =>
      p.trim().split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
    );
 
    console.log("Received bodyParts:", formatted);
    console.log("Received symptoms:", symptoms);
 
    const conditions = await Condition.find({
      bodyPart: { $in: formatted }
    });
 
    const results = evaluateSymptoms(conditions, symptoms);
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});
 
export default router;
 