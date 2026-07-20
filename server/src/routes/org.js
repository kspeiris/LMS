import { Router } from "express";
import { Department } from "../models/Department.js";
import { Team } from "../models/Team.js";
import { requireAuth, requirePerm } from "../middleware/auth.js";

const orgRoutes = Router();

orgRoutes.get("/departments", requireAuth, async (req, res, next) => {
  try {
    const departments = await Department.find().sort({ name: 1 });
    res.json(departments);
  } catch (err) {
    next(err);
  }
});

orgRoutes.post("/departments", requireAuth, requirePerm("org:manage"), async (req, res, next) => {
  try {
    const { name } = req.body;
    const department = await Department.create({ name });
    res.status(201).json(department);
  } catch (err) {
    next(err);
  }
});

orgRoutes.get("/teams", requireAuth, async (req, res, next) => {
  try {
    const teams = await Team.find().sort({ name: 1 });
    res.json(teams);
  } catch (err) {
    next(err);
  }
});

orgRoutes.post("/teams", requireAuth, requirePerm("org:manage"), async (req, res, next) => {
  try {
    const { name, departmentId } = req.body;
    const team = await Team.create({ name, departmentId });
    res.status(201).json(team);
  } catch (err) {
    next(err);
  }
});

export { orgRoutes };
