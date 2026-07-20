import { Router } from "express";
import { User } from "../models/User.js";
import { requireAuth, requirePerm } from "../middleware/auth.js";
import { hashPassword } from "../utils/passwords.js";

const userRoutes = Router();

userRoutes.get("/", requireAuth, requirePerm("user:manage"), async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 }).select("email name role status departmentId managerId");
    res.json(users);
  } catch (err) {
    next(err);
  }
});

userRoutes.get("/:id", requireAuth, async (req, res, next) => {
  try {
    if (req.user.role !== "admin" && req.user.id !== req.params.id) {
      return res.status(403).json({ error: "Forbidden" });
    }
    const user = await User.findById(req.params.id).select("email name role status departmentId managerId");
    res.json(user);
  } catch (err) {
    next(err);
  }
});

userRoutes.post("/", requireAuth, requirePerm("user:manage"), async (req, res, next) => {
  try {
    const { email, name, role = "learner", password = "Welcome123!", departmentId, managerId } = req.body;
    const passwordHash = await hashPassword(password);
    const user = await User.create({
      email,
      name,
      role,
      passwordHash,
      departmentId: departmentId || null,
      managerId: managerId || null
    });
    res.status(201).json({ id: user.id, email: user.email, name: user.name, role: user.role, status: user.status });
  } catch (err) {
    next(err);
  }
});

userRoutes.patch("/:id", requireAuth, async (req, res, next) => {
  try {
    if (req.user.role !== "admin" && req.user.id !== req.params.id) {
      return res.status(403).json({ error: "Forbidden" });
    }
    const { name, status, role, departmentId, managerId } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      {
        ...(name !== undefined ? { name } : {}),
        ...(status !== undefined ? { status } : {}),
        ...(role !== undefined ? { role } : {}),
        ...(departmentId !== undefined ? { departmentId } : {}),
        ...(managerId !== undefined ? { managerId } : {})
      },
      { new: true }
    ).select("email name role status departmentId managerId");
    res.json(user);
  } catch (err) {
    next(err);
  }
});

export { userRoutes };
