import { Router } from "express";
import {
  createTask,
  getTask,
  updateTaskStatus,
} from "../controllers/taskController.js";

const router = Router();
router.get("/", getTask);
router.post("/", createTask);
router.patch("/:taskId/status", updateTaskStatus);
export default router;
