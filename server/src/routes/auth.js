import { Router } from "express";
import { User } from "../models/User.js";
import { hashPassword, verifyPassword } from "../utils/passwords.js";
import { signToken } from "../utils/tokens.js";
import { requireAuth } from "../middleware/auth.js";

const authRoutes = Router();

const VALID_ROLES = ["admin", "instructor", "learner", "manager"];

authRoutes.post("/register", async (req, res, next) => {
  try {
    const { email, name, password, role, departmentId, managerId } = req.body;
    if (!email || !name || !password) {
      return res.status(400).json({ error: "Missing fields" });
    }
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ error: "Email already registered" });
    }
    const userCount = await User.estimatedDocumentCount();
    const resolvedRole =
      userCount === 0
        ? "admin"
        : VALID_ROLES.includes(role)
        ? role
        : "learner";
    const passwordHash = await hashPassword(password);
    const user = await User.create({
      email,
      name,
      role: resolvedRole,
      passwordHash,
      departmentId: departmentId || null,
      managerId: managerId || null
    });
    const token = signToken({ id: user.id, role: user.role, email: user.email });
    res.status(201).json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role, status: user.status } });
  } catch (err) {
    next(err);
  }
});

authRoutes.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });
    const ok = await verifyPassword(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });
    const token = signToken({ id: user.id, role: user.role, email: user.email });
    res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role, status: user.status } });
  } catch (err) {
    next(err);
  }
});

authRoutes.get("/me", requireAuth, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select("email name role status departmentId managerId");
    res.json(user);
  } catch (err) {
    next(err);
  }
});

export { authRoutes };
