const API_ROOT = import.meta.env.VITE_API_URL || "";
const BASE_URL = `${API_ROOT}/api/tasks`;

async function handle(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed with ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export function fetchTasks() {
  return fetch(BASE_URL).then(handle);
}

export function fetchStatuses() {
  return fetch(`${API_ROOT}/api/statuses`).then(handle);
}

export function addTask(task) {
  return fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  }).then(handle);
}

export function updateTask(id, updates) {
  return fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  }).then(handle);
}

export function deleteTask(id) {
  return fetch(`${BASE_URL}/${id}`, { method: "DELETE" }).then(handle);
}
