import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { errorHandler } from "./middleware/error.js";
import { routes } from "./routes/index.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ ok: true, service: "lms-api", routes: ["/health", "/api"] });
});

app.get("/health", (req, res) => {
  res.json({ ok: true, service: "lms-api" });
});

app.use("/api", routes);
app.use(errorHandler);

export { app };
