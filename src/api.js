const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";

async function request(path, body) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

export function loginUser(email, password) {
  return request("/api/login", { email, password });
}

export function registerUser(name, email, password) {
  return request("/api/signup", { name, email, password });
}
