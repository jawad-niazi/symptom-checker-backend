import express from "express";
import BodyPart from "../models/BodyPart.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const bodyParts = await BodyPart.find();
  res.json(bodyParts);
});

export default router;
