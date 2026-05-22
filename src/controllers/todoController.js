const {
  createTodoService,

  getTodosService,

  getTodoByIdService,

  updateTodoService,

  deleteTodoService,
} = require("../services/todoService");

exports.createTodo = async (req, res) => {
  try {
    const result = await createTodoService(
      req.user.id,
      req.body,
    );

    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getTodos = async (req, res) => {
  try {
    const result = await getTodosService(req.user.id);

    res.json(result);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getTodoById = async (req, res) => {
  try {
    const result = await getTodoByIdService(
      req.user.id,
      req.params.id,
    );

    res.json(result);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.updateTodo = async (req, res) => {
  try {
    const result = await updateTodoService(
      req.user.id,
      req.params.id,
      req.body,
    );

    res.json(result);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.deleteTodo = async (req, res) => {
  try {
    const result = await deleteTodoService(
      req.user.id,
      req.params.id,
    );

    res.json(result);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
