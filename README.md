# Corporate LMS (MVP)

This scaffold provides a single-tenant corporate LMS MVP with a React client and an Express API.

## Stack
- Client: React + Vite
- API: Node.js + Express
- DB: MongoDB (Mongoose)

## Quick Start

1) Install dependencies
```bash
cd server
npm install
cd ..
cd client
npm install
```

2) Configure database
```bash
# Make sure MongoDB is running locally
```

3) Create `.env` from example
```bash
cd server
cp .env.example .env
```
Update `MONGO_URL` if needed.

4) Run dev servers
```bash
# Terminal 1
cd server
npm run dev

# Terminal 2
cd client
npm run dev
```

## What's Included
- Auth + roles (admin, instructor, learner)
- Courses + lessons
- Enrollments
- Quizzes + attempts
- Progress tracking

## Roles & Access

The platform enforces role-based access control (RBAC). Roles:

| Role | Can |
| --- | --- |
| `admin` | Everything: users, org structure, compliance rules, reports, and all content management. |
| `manager` | Manage enrollments, compliance rules, organization (departments/teams), issue certificates, and view reports. |
| `instructor` | Create/manage courses, lessons, quizzes, and badges; issue certificates; view reports. |
| `learner` | Browse/enroll in courses, study lessons, take quizzes, and view own progress/certificates/badges. |

- The **first registered user** becomes `admin` automatically.
- A bootstrap admin is also seeded on startup if the database is empty (see `SEED_ADMIN_*` in `.env.example`).
- The **admin role is reserved** — it cannot be self-assigned at registration. Use the role selector on the register screen to create `instructor`/`manager` accounts, or have an admin promote via the Users API.
- The sidebar, page actions, and gated routes all adapt to the signed-in role.
