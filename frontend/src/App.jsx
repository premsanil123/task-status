import { useEffect, useState } from "react";
import { fetchTasks, fetchStatuses, addTask, updateTask, deleteTask } from "./api";
import { colorsForStatus } from "./statusColors";
import "./App.css";

const EMPTY_FORM = {
  title: "",
  description: "",
  developer: "",
  qa: "",
  startDate: "",
  endDate: "",
  status: "To Do",
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTasks()
      .then(setTasks)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));

    fetchStatuses()
      .then(setStatuses)
      .catch((err) => setError(err.message));
  }, []);

  function updateForm(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleAdd(e) {
    e.preventDefault();
    if (!form.title.trim()) return;
    try {
      const task = await addTask(form);
      setTasks((prev) => [...prev, task]);
      setForm(EMPTY_FORM);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleStatusChange(task, status) {
    try {
      const updated = await updateTask(task.id, { status });
      setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="app">
      <h1>Task Tracker</h1>

      <form className="add-form" onSubmit={handleAdd}>
        <div className="form-grid">
          <label>
            Task
            <input
              type="text"
              placeholder="Task title"
              value={form.title}
              onChange={(e) => updateForm("title", e.target.value)}
              required
            />
          </label>
          <label className="span-2">
            Description
            <input
              type="text"
              placeholder="What needs to be done?"
              value={form.description}
              onChange={(e) => updateForm("description", e.target.value)}
            />
          </label>
          <label>
            Developer
            <input
              type="text"
              placeholder="Developer name"
              value={form.developer}
              onChange={(e) => updateForm("developer", e.target.value)}
            />
          </label>
          <label>
            QA
            <input
              type="text"
              placeholder="QA name"
              value={form.qa}
              onChange={(e) => updateForm("qa", e.target.value)}
            />
          </label>
          <label>
            Start Date
            <input
              type="date"
              value={form.startDate}
              onChange={(e) => updateForm("startDate", e.target.value)}
            />
          </label>
          <label>
            End Date
            <input
              type="date"
              value={form.endDate}
              onChange={(e) => updateForm("endDate", e.target.value)}
            />
          </label>
          <label>
            Status
            <select value={form.status} onChange={(e) => updateForm("status", e.target.value)}>
              {(statuses.length ? statuses : [form.status]).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        </div>
        <button type="submit">Add Task</button>
      </form>

      {error && <p className="error">{error}</p>}
      {loading && <p>Loading tasks…</p>}

      {!loading && (
        <div className="table-wrap">
          <table className="task-table">
            <thead>
              <tr>
                <th>Task</th>
                <th>Description</th>
                <th>Developer</th>
                <th>QA</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => {
                const colors = colorsForStatus(task.status);
                return (
                  <tr key={task.id}>
                    <td>{task.title}</td>
                    <td>{task.description}</td>
                    <td>{task.developer}</td>
                    <td>{task.qa}</td>
                    <td>{task.startDate}</td>
                    <td>{task.endDate}</td>
                    <td>
                      <select
                        className="status-select"
                        style={{ background: colors.bg, color: colors.fg }}
                        value={task.status}
                        onChange={(e) => handleStatusChange(task, e.target.value)}
                      >
                        {(statuses.length ? statuses : [task.status]).map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <button className="delete-btn" onClick={() => handleDelete(task.id)}>
                        ✕
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {tasks.length === 0 && <p>No tasks yet — add one above.</p>}
        </div>
      )}
    </div>
  );
}
