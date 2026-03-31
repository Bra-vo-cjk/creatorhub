
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: String,
  password: String,
  plan: { type: String, default: "free" }
});

export default mongoose.model("User", userSchema);
