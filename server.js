const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");
const path = require("path");
const app = express();
const PORT = 3000;
const TASKS_FILE = path.join(__dirname, "tasks.json");
app.use(bodyParser.json());
app.use(express.static("public"));
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path} ${new Date().toISOString()}`);
  next();
});
const validateTask = (req, res, next) => {
  if (!req.body.title || req.body.title.trim() === "") {
    return res.status(400).json({ error: "Title is required" });
  }
  next();
};
const readTasksFromFile = () => {
  const data = fs.readFileSync(TASKS_FILE);
  return JSON.parse(data);
};
const writeTasksToFile = (tasks) => {
  fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));
};
app.get("/tasks", (req, res) => {
  const tasks = readTasksFromFile();
  if (req.query.completed) {
    const completed = req.query.completed === "true";
    return res.json(tasks.filter((task) => task.completed === completed));
  }
  res.json(tasks);
});
app.get("/tasks/:id", (req, res) => {
  const tasks = readTasksFromFile();
  const task = tasks.find((t) => t.id === parseInt(req.params.id));
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }
  res.json(task);
});
app.post("/tasks", validateTask, (req, res) => {
  const tasks = readTasksFromFile();
  const newTask = {
    id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
    title: req.body.title,
    description: req.body.description || "",
    completed: req.body.completed || false,
    createdAt: new Date().toISOString(),
  };
  tasks.push(newTask);
  writeTasksToFile(tasks);
  res.status(201).json(newTask);
});
app.patch("/tasks/:id", validateTask, (req, res) => {
  const tasks = readTasksFromFile();
  const task = tasks.find((t) => t.id === parseInt(req.params.id));
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }
  Object.assign(task, req.body);
  writeTasksToFile(tasks);
  res.json(task);
});
app.delete("/tasks/:id", (req, res) => {
  let tasks = readTasksFromFile();
  const taskIndex = tasks.findIndex((t) => t.id === parseInt(req.params.id));
  if (taskIndex === -1) {
    return res.status(404).json({ error: "Task not found" });
  }
  tasks.splice(taskIndex, 1);
  writeTasksToFile(tasks);
  res.status(204).send();
});
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
