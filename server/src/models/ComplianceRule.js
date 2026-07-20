import { mongoose } from "../db.js";

const complianceRuleSchema = new mongoose.Schema(
  {
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    role: { type: String },
    departmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
    dueDays: { type: Number, default: 30 }
  },
  { timestamps: true }
);

export const ComplianceRule = mongoose.model("ComplianceRule", complianceRuleSchema);
