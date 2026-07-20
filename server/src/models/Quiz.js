import { mongoose } from "../db.js";

const quizSchema = new mongoose.Schema(
  {
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    title: { type: String, required: true },
    passMark: { type: Number, default: 70 }
  },
  { timestamps: true }
);

export const Quiz = mongoose.model("Quiz", quizSchema);
