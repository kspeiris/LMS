import { Router } from "express";
import { ComplianceRule } from "../models/ComplianceRule.js";
import { Enrollment } from "../models/Enrollment.js";
import { User } from "../models/User.js";
import { requireAuth, requirePerm } from "../middleware/auth.js";

const complianceRoutes = Router();

complianceRoutes.get("/rules", requireAuth, requirePerm("compliance:manage"), async (req, res, next) => {
  try {
    const rules = await ComplianceRule.find();
    res.json(rules);
  } catch (err) {
    next(err);
  }
});

complianceRoutes.post("/rules", requireAuth, requirePerm("compliance:manage"), async (req, res, next) => {
  try {
    const { courseId, role, departmentId, dueDays = 30 } = req.body;
    const rule = await ComplianceRule.create({ courseId, role, departmentId, dueDays });
    res.status(201).json(rule);
  } catch (err) {
    next(err);
  }
});

complianceRoutes.post("/apply", requireAuth, requirePerm("compliance:manage"), async (req, res, next) => {
  try {
    const { ruleId } = req.body;
    const rule = await ComplianceRule.findById(ruleId);
    if (!rule) return res.status(404).json({ error: "Rule not found" });

    const userFilter = {
      ...(rule.role ? { role: rule.role } : {}),
      ...(rule.departmentId ? { departmentId: rule.departmentId } : {})
    };
    const users = await User.find(userFilter).select("_id");
    let created = 0;
    for (const user of users) {
      const exists = await Enrollment.findOne({ userId: user._id, courseId: rule.courseId });
      if (exists) continue;
      const dueDate = rule.dueDays ? new Date(Date.now() + rule.dueDays * 24 * 3600 * 1000) : null;
      await Enrollment.create({ userId: user._id, courseId: rule.courseId, status: "active", dueDate });
      created += 1;
    }
    res.json({ ok: true, users: users.length, created });
  } catch (err) {
    next(err);
  }
});

export { complianceRoutes };
