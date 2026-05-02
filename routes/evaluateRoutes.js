import express from "express";
import { evaluateSymptoms } from "../services/ruleEngine.js";
import Condition from "../models/Condition.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { condition, symptoms } = req.body;

    if (!condition || !symptoms || symptoms.length === 0) {
      return res.json({ message: "Invalid input" });
    }

    // 1️⃣ Fetch condition directly from DB
    const conditionDoc = await Condition.findOne({
      name: condition.toLowerCase().trim()
    });

    if (!conditionDoc) {
      return res.json({ message: "Condition not found" });
    }

    // 2️⃣ Evaluate using DB-backed rule engine
    const result = evaluateSymptoms(
      conditionDoc.name,
      symptoms,
      conditionDoc
    );

    res.json(result);
  } catch (err) {
    console.error("Evaluation error:", err);
    res.status(500).json({ error: "Evaluation failed" });
  }
});

export default router;
