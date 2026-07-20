import { Router } from "express";
import { Lesson } from "../models/Lesson.js";
import { requireAuth, requirePerm } from "../middleware/auth.js";

const lessonRoutes = Router();

lessonRoutes.get("/", requireAuth, async (req, res, next) => {
  try {
    const { courseId } = req.query;
    const filter = courseId ? { courseId } : {};
    const lessons = await Lesson.find(filter).sort({ sortOrder: 1 });
    res.json(lessons);
  } catch (err) {
    next(err);
  }
});

lessonRoutes.post("/", requireAuth, requirePerm("content:create"), async (req, res, next) => {
  try {
    const { courseId, title, content, sortOrder = 0 } = req.body;
    const lesson = await Lesson.create({ courseId, title, content, sortOrder });
    res.status(201).json(lesson);
  } catch (err) {
    next(err);
  }
});

lessonRoutes.patch("/:id", requireAuth, requirePerm("content:create"), async (req, res, next) => {
  try {
    const { title, content, sortOrder } = req.body;
    const lesson = await Lesson.findByIdAndUpdate(
      req.params.id,
      {
        ...(title !== undefined ? { title } : {}),
        ...(content !== undefined ? { content } : {}),
        ...(sortOrder !== undefined ? { sortOrder } : {})
      },
      { new: true }
    );
    res.json(lesson);
  } catch (err) {
    next(err);
  }
});

export { lessonRoutes };
