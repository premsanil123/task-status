export const STATUSES = ["To Do", "In Progress", "In Review", "Done", "Blocked"];

let nextId = 1;

function makeTask(fields) {
  return {
    id: nextId++,
    title: fields.title,
    description: fields.description || "",
    developer: fields.developer || "",
    qa: fields.qa || "",
    startDate: fields.startDate || "",
    endDate: fields.endDate || "",
    status: fields.status || "To Do",
    createdAt: new Date().toISOString(),
  };
}

const tasks = [
  makeTask({
    title: "Welcome to your task tracker",
    description: "This is a sample task — edit or delete it.",
    developer: "Unassigned",
    qa: "Unassigned",
    startDate: "",
    endDate: "",
    status: "To Do",
  }),
];

export function listTasks() {
  return tasks;
}

export function getTask(id) {
  return tasks.find((t) => t.id === id);
}

export function createTask(fields) {
  const task = makeTask(fields);
  tasks.push(task);
  return task;
}

const EDITABLE_FIELDS = ["title", "description", "developer", "qa", "startDate", "endDate", "status"];

export function updateTask(id, updates) {
  const task = getTask(id);
  if (!task) return null;
  for (const field of EDITABLE_FIELDS) {
    if (typeof updates[field] === "string") task[field] = updates[field];
  }
  return task;
}

export function deleteTask(id) {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
}
