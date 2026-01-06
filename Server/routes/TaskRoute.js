const express = require("express");
const { addTask, getTask, searchTasks } = require("../controller/TaskController");
const router = express.Router();

router.post("/add", addTask);
router.get("/", getTask);
router.get("/search", searchTasks);

module.exports = router;
