import { mongoose } from "../db.js";

const badgeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String }
  },
  { timestamps: true }
);

export const Badge = mongoose.model("Badge", badgeSchema);
