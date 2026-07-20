import { Router } from "express";
import { Certificate } from "../models/Certificate.js";
import { requireAuth, requirePerm } from "../middleware/auth.js";

const certificateRoutes = Router();

certificateRoutes.get("/", requireAuth, async (req, res, next) => {
  try {
    const userId = req.user.role === "admin" ? req.query.userId || null : req.user.id;
    const filter = userId ? { userId } : {};
    const certificates = await Certificate.find(filter);
    res.json(certificates);
  } catch (err) {
    next(err);
  }
});

certificateRoutes.post("/", requireAuth, requirePerm("certificate:issue"), async (req, res, next) => {
  try {
    const { userId, courseId, score, expiresAt } = req.body;
    const certificate = await Certificate.create({ userId, courseId, score, expiresAt });
    res.status(201).json(certificate);
  } catch (err) {
    next(err);
  }
});

export { certificateRoutes };
