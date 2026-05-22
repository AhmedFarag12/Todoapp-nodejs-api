const Todo = require("../models/Todo");

exports.createTodoService = async (userId, data) => {
  const { title, description, date } = data;

  const todo = await Todo.create({
    title,

    description,

    date,

    user: userId,
  });

  return todo;
};

exports.getTodosService = async (userId) => {
  const todos = await Todo.find({
    user: userId,
  }).sort({ createdAt: -1 });

  return todos;
};

exports.getTodoByIdService = async (userId, id) => {
  const todo = await Todo.findOne({
    _id: id,
    user: userId,
  });

  if (!todo) {
    throw new Error("todo not found");
  }

  return todo;
};

exports.updateTodoService = async (userId, id, data) => {
  const todo = await Todo.findOneAndUpdate(
    {
      _id: id,
      user: userId,
    },

    data,

    {
      new: true,
    },
  );

  if (!todo) {
    throw new Error("todo not found");
  }

  return todo;
};

exports.deleteTodoService = async (userId, id) => {
  const todo = await Todo.findOneAndDelete({
    _id: id,
    user: userId,
  });

  if (!todo) {
    throw new Error("todo not found");
  }

  return todo;
};
