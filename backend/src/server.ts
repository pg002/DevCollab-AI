import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.status(200).json({
    message: "Welcome to DevCollab AI",
    status: "running",
  });
});

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({
    status: "healthy",
  });
});

app.use((_req: Request, res: Response) => {
  res.status(404).json({
    error: "Route not found",
  });
});

app.listen(PORT, () => {
  console.log(`DevCollab AI backend running on port ${PORT}`);
});