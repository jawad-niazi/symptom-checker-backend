import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    console.log("Connecting DB...");
    await connectDB(); // 🔥 IMPORTANT (await)

    console.log("DB connected");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (err) {
    console.error("DB ERROR:", err);
  }
};

start();