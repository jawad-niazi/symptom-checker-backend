import mongoose from "mongoose";

const bodyPartSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  view: {
    type: String,
    enum: ["front", "back"],
    required: true,
  },
});

export default mongoose.model("BodyPart", bodyPartSchema);
