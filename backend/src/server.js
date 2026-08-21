import express from "express";
import cors from "cors";
import { listTasks, createTask, updateTask, deleteTask, STATUSES } from "./store.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/api/statuses", (req, res) => {
  res.json(STATUSES);
});

app.get("/api/tasks", (req, res) => {
  res.json(listTasks());
});

app.post("/api/tasks", (req, res) => {
  const { title, description, developer, qa, startDate, endDate, status } = req.body;
  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "title is required" });
  }
  if (status && !STATUSES.includes(status)) {
    return res.status(400).json({ error: `status must be one of ${STATUSES.join(", ")}` });
  }
  res.status(201).json(
    createTask({ title: title.trim(), description, developer, qa, startDate, endDate, status })
  );
});

app.put("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;
  if (status && !STATUSES.includes(status)) {
    return res.status(400).json({ error: `status must be one of ${STATUSES.join(", ")}` });
  }
  const task = updateTask(id, req.body);
  if (!task) return res.status(404).json({ error: "task not found" });
  res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const ok = deleteTask(id);
  if (!ok) return res.status(404).json({ error: "task not found" });
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Task tracker API listening on http://localhost:${PORT}`);
});
