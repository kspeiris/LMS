import { mongoose } from "../db.js";

const quizQuestionSchema = new mongoose.Schema(
  {
    quizId: { type: mongoose.Schema.Types.ObjectId, ref: "Quiz", required: true },
    prompt: { type: String, required: true },
    options: { type: [String], default: [] },
    correctIndex: { type: Number, required: true }
  },
  { timestamps: true }
);

export const QuizQuestion = mongoose.model("QuizQuestion", quizQuestionSchema);
