import { mongoose } from "../db.js";

const lessonSchema = new mongoose.Schema(
  {
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    title: { type: String, required: true },
    content: { type: String },
    sortOrder: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const Lesson = mongoose.model("Lesson", lessonSchema);
