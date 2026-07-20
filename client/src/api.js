const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

function authHeaders() {
  const token = localStorage.getItem("lms_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function apiFetch(url, options = {}) {
  const res = await fetch(url, options);
  if (res.status === 401) {
    localStorage.removeItem("lms_token");
    window.location.reload();
    throw new Error("Unauthorized");
  }
  return res.json();
}

export async function getCourses() {
  return apiFetch(`${API_URL}/courses`, { headers: authHeaders() });
}

export async function getProgress() {
  return apiFetch(`${API_URL}/progress`, { headers: authHeaders() });
}

export async function getUsers() {
  return apiFetch(`${API_URL}/users`, { headers: authHeaders() });
}

export async function getDepartments() {
  return apiFetch(`${API_URL}/org/departments`, { headers: authHeaders() });
}

export async function getTeams() {
  return apiFetch(`${API_URL}/org/teams`, { headers: authHeaders() });
}

export async function getLessons(courseId) {
  const url = courseId ? `${API_URL}/lessons?courseId=${courseId}` : `${API_URL}/lessons`;
  return apiFetch(url, { headers: authHeaders() });
}

export async function getEnrollments() {
  return apiFetch(`${API_URL}/enrollments`, { headers: authHeaders() });
}

export async function getQuizzes(courseId) {
  const url = courseId ? `${API_URL}/quizzes?courseId=${courseId}` : `${API_URL}/quizzes`;
  return apiFetch(url, { headers: authHeaders() });
}

export async function getComplianceRules() {
  return apiFetch(`${API_URL}/compliance/rules`, { headers: authHeaders() });
}

export async function getBadges() {
  return apiFetch(`${API_URL}/badges`, { headers: authHeaders() });
}

export async function getCertificates() {
  return apiFetch(`${API_URL}/certificates`, { headers: authHeaders() });
}

export async function getReportCompliance() {
  return apiFetch(`${API_URL}/reports/compliance`, { headers: authHeaders() });
}

export async function getReportEngagement() {
  return apiFetch(`${API_URL}/reports/engagement`, { headers: authHeaders() });
}

export async function getCurrentUser() {
  return apiFetch(`${API_URL}/auth/me`, { headers: authHeaders() });
}

export async function login(email, password) {
  return apiFetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
}

export async function createCourse(payload) {
  return apiFetch(`${API_URL}/courses`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(payload)
  });
}

export async function createLesson(payload) {
  return apiFetch(`${API_URL}/lessons`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(payload)
  });
}

export async function createQuiz(payload) {
  return apiFetch(`${API_URL}/quizzes`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(payload)
  });
}

export async function getQuizQuestions(quizId) {
  return apiFetch(`${API_URL}/quizzes/${quizId}/questions`, { headers: authHeaders() });
}

export async function submitQuizAttempt(quizId, score) {
  return apiFetch(`${API_URL}/quizzes/${quizId}/attempts`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify({ score })
  });
}

export async function enrollInCourse(courseId) {
  return apiFetch(`${API_URL}/enrollments`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify({ courseId })
  });
}

export async function updateProgress(courseId, percent) {
  return apiFetch(`${API_URL}/progress`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify({ courseId, percent })
  });
}

export async function register(payload) {
  return apiFetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
}
