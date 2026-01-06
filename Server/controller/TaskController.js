const Task = require("../models/TaskModels");

exports.addTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getTask = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
exports.searchTasks = async (req, res) => {
  try {
    const q = req.query.q || "";

    const tasks = await Task.find({
      title: new RegExp(q, "i"),
    });

    res.json(tasks);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
