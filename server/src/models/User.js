import { mongoose } from "../db.js";

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    role: { type: String, enum: ["admin", "instructor", "learner", "manager"], default: "learner" },
    status: { type: String, default: "active" },
    passwordHash: { type: String, required: true },
    departmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
    managerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
