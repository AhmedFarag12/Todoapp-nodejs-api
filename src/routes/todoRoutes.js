const express = require("express");

const {
  createTodo,

  getTodos,

  getTodoById,

  updateTodo,

  deleteTodo,
} = require("../controllers/todoController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.post("/", createTodo);

router.get("/", getTodos);

router.get("/:id", getTodoById);

router.put("/:id", updateTodo);

router.delete("/:id", deleteTodo);

module.exports = router;
