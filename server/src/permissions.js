export const ROLES = ["admin", "instructor", "manager", "learner"];

export const ROLE_LABELS = {
  admin: "Administrator",
  instructor: "Instructor",
  manager: "Manager",
  learner: "Learner",
};

const PERMISSIONS = {
  "course:manage": ["admin", "instructor"],
  "content:create": ["admin", "instructor"],
  "quiz:manage": ["admin", "instructor"],
  "badge:manage": ["admin", "instructor"],
  "certificate:issue": ["admin", "manager", "instructor"],
  "enrollment:manage": ["admin", "manager"],
  "compliance:manage": ["admin", "manager"],
  "org:manage": ["admin", "manager"],
  "report:view": ["admin", "manager", "instructor"],
  "user:manage": ["admin"],
};

export function can(role, action) {
  return (PERMISSIONS[action] || []).includes(role);
}

export function rolesFor(action) {
  return PERMISSIONS[action] || [];
}

export { PERMISSIONS };
