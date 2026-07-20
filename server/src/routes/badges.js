import { Router } from "express";
import { Badge } from "../models/Badge.js";
import { UserBadge } from "../models/UserBadge.js";
import { requireAuth, requirePerm } from "../middleware/auth.js";

const badgeRoutes = Router();

badgeRoutes.get("/", requireAuth, async (req, res, next) => {
  try {
    const badges = await Badge.find();
    res.json(badges);
  } catch (err) {
    next(err);
  }
});

badgeRoutes.post("/", requireAuth, requirePerm("badge:manage"), async (req, res, next) => {
  try {
    const { name, description } = req.body;
    const badge = await Badge.create({ name, description });
    res.status(201).json(badge);
  } catch (err) {
    next(err);
  }
});

badgeRoutes.post("/award", requireAuth, requirePerm("badge:manage"), async (req, res, next) => {
  try {
    const { userId, badgeId } = req.body;
    const record = await UserBadge.create({ userId, badgeId });
    res.status(201).json(record);
  } catch (err) {
    next(err);
  }
});

export { badgeRoutes };
