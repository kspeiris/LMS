import { Router } from "express";
import { Progress } from "../models/Progress.js";
import { requireAuth } from "../middleware/auth.js";

const progressRoutes = Router();

progressRoutes.get("/", requireAuth, async (req, res, next) => {
  try {
    const userId = req.user.role === "admin" ? req.query.userId || null : req.user.id;
    const filter = userId ? { userId } : {};
    const progress = await Progress.find(filter);
    res.json(progress);
  } catch (err) {
    next(err);
  }
});

progressRoutes.post("/", requireAuth, async (req, res, next) => {
  try {
    const { courseId, percent } = req.body;
    const progress = await Progress.findOneAndUpdate(
      { userId: req.user.id, courseId },
      { percentComplete: percent },
      { new: true, upsert: true }
    );
    res.json(progress);
  } catch (err) {
    next(err);
  }
});

export { progressRoutes };
