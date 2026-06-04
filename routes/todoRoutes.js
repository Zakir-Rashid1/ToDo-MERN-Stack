import express from "express";
import {
  createTodoController,
  deleteTodoController,
  getTodoController,
  updateTodoController,
} from "../controllers/todoController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

//create todo
router.post("/create", authMiddleware, createTodoController);

//Get todo
router.get("/getAll/:userId", authMiddleware, getTodoController);

// Delete todo
router.delete("/delete/:id", authMiddleware, deleteTodoController);

//Update todo
router.patch("/update/:id", authMiddleware, updateTodoController);

export default router;
