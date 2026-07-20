import { mongoose } from "../db.js";

const teamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    departmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Department" }
  },
  { timestamps: true }
);

export const Team = mongoose.model("Team", teamSchema);
