import { Router } from "express";
import { Course } from "../models/Course.js";
import { requireAuth, requirePerm } from "../middleware/auth.js";

const courseRoutes = Router();

courseRoutes.get("/", requireAuth, async (req, res, next) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.json(courses);
  } catch (err) {
    next(err);
  }
});

courseRoutes.post("/", requireAuth, requirePerm("course:manage"), async (req, res, next) => {
  try {
    const { title, description, status = "draft" } = req.body;
    const course = await Course.create({ title, description, status, createdBy: req.user.id });
    res.status(201).json(course);
  } catch (err) {
    next(err);
  }
});

courseRoutes.get("/:id", requireAuth, async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    res.json(course);
  } catch (err) {
    next(err);
  }
});

courseRoutes.patch("/:id", requireAuth, requirePerm("course:manage"), async (req, res, next) => {
  try {
    const { title, description, status } = req.body;
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      {
        ...(title !== undefined ? { title } : {}),
        ...(description !== undefined ? { description } : {}),
        ...(status !== undefined ? { status } : {})
      },
      { new: true }
    );
    res.json(course);
  } catch (err) {
    next(err);
  }
});

export { courseRoutes };
