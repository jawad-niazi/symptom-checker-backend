import express from "express";
import Condition from "../models/Condition.js";
 
const router = express.Router();
 
router.get("/:bodyPart", async (req, res) => {
  try {
    // comma-separated support: /conditions/head,chest OR single: /conditions/head
    const parts = req.params.bodyPart.split(",").map(p =>
      p.trim().split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
    );
 
    console.log("Fetching for parts:", parts);
 
    const data = await Condition.find({
      bodyPart: { $in: parts }
    }).lean();
 
    console.log("Data length:", data.length);
    res.json(data);
  } catch (error) {
    console.error("ERROR:", error);
    res.status(500).json({ message: "Server Error" });
  }
});
 
export default router;