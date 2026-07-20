import { Router } from "express";
import { Quiz } from "../models/Quiz.js";
import { QuizQuestion } from "../models/QuizQuestion.js";
import { QuizAttempt } from "../models/QuizAttempt.js";
import { requireAuth, requirePerm } from "../middleware/auth.js";

const quizRoutes = Router();

quizRoutes.get("/", requireAuth, async (req, res, next) => {
  try {
    const { courseId } = req.query;
    const filter = courseId ? { courseId } : {};
    const quizzes = await Quiz.find(filter);
    res.json(quizzes);
  } catch (err) {
    next(err);
  }
});

quizRoutes.post("/", requireAuth, requirePerm("quiz:manage"), async (req, res, next) => {
  try {
    const { courseId, title, passMark = 70 } = req.body;
    const quiz = await Quiz.create({ courseId, title, passMark });
    res.status(201).json(quiz);
  } catch (err) {
    next(err);
  }
});

quizRoutes.post("/:id/questions", requireAuth, requirePerm("quiz:manage"), async (req, res, next) => {
  try {
    const { prompt, options, correctIndex } = req.body;
    const question = await QuizQuestion.create({
      quizId: req.params.id,
      prompt,
      options: options || [],
      correctIndex
    });
    res.status(201).json(question);
  } catch (err) {
    next(err);
  }
});

quizRoutes.get("/:id/questions", requireAuth, async (req, res, next) => {
  try {
    const questions = await QuizQuestion.find({ quizId: req.params.id });
    res.json(questions);
  } catch (err) {
    next(err);
  }
});

quizRoutes.post("/:id/attempts", requireAuth, async (req, res, next) => {
  try {
    const { score } = req.body;
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ error: "Quiz not found" });
    const passed = score >= quiz.passMark;
    const attempt = await QuizAttempt.create({
      quizId: req.params.id,
      userId: req.user.id,
      score,
      passed
    });
    res.status(201).json(attempt);
  } catch (err) {
    next(err);
  }
});

export { quizRoutes };
