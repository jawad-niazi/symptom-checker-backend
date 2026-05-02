import mongoose from "mongoose";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import Condition from "./models/Condition.js";

dotenv.config();

const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB...");

    const dataFolder = "./data";
    const files = fs.readdirSync(dataFolder);

    for (const file of files) {
      if (file.endsWith(".json")) {
        const filePath = path.join(dataFolder, file);

        const rawData = fs.readFileSync(filePath, "utf-8");
        const parsedData = JSON.parse(rawData);

        if (parsedData.length > 0) {
          const bodyPart = parsedData[0].bodyPart;

          console.log(`Importing ${bodyPart} diseases...`);

          await Condition.deleteMany({ bodyPart });
          await Condition.insertMany(parsedData);

          console.log(`✅ ${bodyPart} imported successfully`);
        }
      }
    }

    console.log("🎉 All datasets imported successfully!");
    process.exit();
  } catch (error) {
    console.error("❌ Error importing data:", error);
    process.exit(1);
  }
};

importData();
