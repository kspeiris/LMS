import { Router } from "express";
import { Enrollment } from "../models/Enrollment.js";
import { requireAuth } from "../middleware/auth.js";
import { can } from "../permissions.js";

const enrollmentRoutes = Router();

enrollmentRoutes.get("/", requireAuth, async (req, res, next) => {
  try {
    const userId = req.user.role === "admin" ? req.query.userId || null : req.user.id;
    const filter = userId ? { userId } : {};
    const enrollments = await Enrollment.find(filter);
    res.json(enrollments);
  } catch (err) {
    next(err);
  }
});

enrollmentRoutes.post("/", requireAuth, async (req, res, next) => {
  try {
    const { userId, courseId, status = "active", dueDate } = req.body;
    if (!courseId) {
      return res.status(400).json({ error: "courseId is required" });
    }
    const targetUserId = userId || req.user.id;
    if (userId && userId !== req.user.id && !can(req.user.role, "enrollment:manage")) {
      return res.status(403).json({ error: "Forbidden" });
    }
    const enrollment = await Enrollment.findOneAndUpdate(
      { userId: targetUserId, courseId },
      { userId: targetUserId, courseId, status, dueDate },
      { new: true, upsert: true }
    );
    res.status(201).json(enrollment);
  } catch (err) {
    next(err);
  }
});

export { enrollmentRoutes };
