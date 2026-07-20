import { Router } from "express";
import { Course } from "../models/Course.js";
import { Enrollment } from "../models/Enrollment.js";
import { Progress } from "../models/Progress.js";
import { User } from "../models/User.js";
import { requireAuth, requirePerm } from "../middleware/auth.js";

const reportRoutes = Router();

reportRoutes.get("/compliance", requireAuth, requirePerm("report:view"), async (req, res, next) => {
  try {
    const courses = await Course.find().select("_id title");
    const data = [];
    for (const course of courses) {
      const enrollments = await Enrollment.countDocuments({ courseId: course._id });
      const completed = await Progress.countDocuments({ courseId: course._id, percentComplete: 100 });
      data.push({
        courseId: course._id,
        title: course.title,
        enrollments,
        completed
      });
    }
    res.json(data);
  } catch (err) {
    next(err);
  }
});

reportRoutes.get("/engagement", requireAuth, requirePerm("report:view"), async (req, res, next) => {
  try {
    const users = await User.find().select("_id name email");
    const data = [];
    for (const user of users) {
      const enrolledCourses = await Enrollment.countDocuments({ userId: user._id });
      const progress = await Progress.find({ userId: user._id }).select("percentComplete");
      const avgProgress = progress.length
        ? progress.reduce((sum, p) => sum + p.percentComplete, 0) / progress.length
        : 0;
      data.push({
        id: user._id,
        name: user.name,
        email: user.email,
        enrolledCourses,
        avgProgress
      });
    }
    res.json(data);
  } catch (err) {
    next(err);
  }
});

export { reportRoutes };
