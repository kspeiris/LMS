import { Router } from "express";
import { authRoutes } from "./auth.js";
import { userRoutes } from "./users.js";
import { orgRoutes } from "./org.js";
import { courseRoutes } from "./courses.js";
import { lessonRoutes } from "./lessons.js";
import { enrollmentRoutes } from "./enrollments.js";
import { quizRoutes } from "./quizzes.js";
import { progressRoutes } from "./progress.js";
import { certificateRoutes } from "./certificates.js";
import { reportRoutes } from "./reports.js";
import { complianceRoutes } from "./compliance.js";
import { badgeRoutes } from "./badges.js";

const routes = Router();

routes.use("/auth", authRoutes);
routes.use("/users", userRoutes);
routes.use("/org", orgRoutes);
routes.use("/courses", courseRoutes);
routes.use("/lessons", lessonRoutes);
routes.use("/enrollments", enrollmentRoutes);
routes.use("/quizzes", quizRoutes);
routes.use("/progress", progressRoutes);
routes.use("/certificates", certificateRoutes);
routes.use("/reports", reportRoutes);
routes.use("/compliance", complianceRoutes);
routes.use("/badges", badgeRoutes);

export { routes };
