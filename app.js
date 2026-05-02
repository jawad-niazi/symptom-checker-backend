import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bodyPartRoutes from "./routes/bodyPartRoutes.js";
import conditionRoutes from "./routes/conditionRoutes.js";
import evaluateRoutes from "./routes/evaluateRoutes.js";
import checkRoutes from "./routes/checkRoutes.js";  // ← ADD

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use("/api/bodyparts", bodyPartRoutes);
app.use("/api/conditions", conditionRoutes);
app.use("/api/evaluate", evaluateRoutes);
app.use("/api/check", checkRoutes);  // ← ADD

export default app;