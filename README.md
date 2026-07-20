# 🏢 Corporate Learning Management System (LMS)

A robust single-tenant Corporate LMS MVP designed for training, compliance monitoring, progress tracking, and role-based course delivery. 

---

## 🏗️ System Architecture

The following diagram illustrates the relationship between the client application, the authentication layers, the server API, and the MongoDB database models:

```mermaid
graph TD
    subgraph Client ["Client Layer (React + Vite + TailwindCSS)"]
        UI["React Router & Pages"]
        API_Wrapper["API Client (api.js)"]
        Auth_Context["Auth Context (JWT Storage)"]
    end

    subgraph Server ["Server Layer (Node.js + Express)"]
        Router["Express Router"]
        Auth_Middleware["Authentication Middleware (JWT verification)"]
        RBAC_Middleware["Role-Based Access Control"]
        Handlers["API Route Handlers"]
    end

    subgraph Database ["Persistence Layer (MongoDB + Mongoose)"]
        Mongoose_Models["Mongoose Models"]
        Mongo_DB[("MongoDB Instance")]
    end

    %% Flow connections
    UI -->|API Requests| API_Wrapper
    UI -->|Reads Session| Auth_Context
    API_Wrapper -->|HTTP requests with Authorization Header| Router
    Router -->|Verifies Token| Auth_Middleware
    Auth_Middleware -->|Checks Permissions| RBAC_Middleware
    RBAC_Middleware -->|Invokes Controller| Handlers
    Handlers -->|Queries / Mutations| Mongoose_Models
    Mongoose_Models -->|Reads / Writes| Mongo_DB
```

---

## 🛠️ Tech Stack

- **Frontend**: React (v18), Vite, TailwindCSS (for styling), Lucide React (for icons)
- **Backend**: Node.js, Express.js
- **Database & ORM**: MongoDB, Mongoose
- **Authentication**: JSON Web Tokens (JWT) & bcryptjs (for password hashing)

---

## 👥 Roles & Access Control (RBAC)

The LMS enforces Role-Based Access Control (RBAC) across both frontend routing/UI elements and backend API endpoints.

| 👥 Role | 🔐 Permissions & Capabilities |
| :--- | :--- |
| **`admin`** | Full platform control: manage all users, organizational units, compliance rules, badges, courses, quizzes, and view system-wide reports. |
| **`manager`** | Manage enrollments, compliance rules, organization structures (departments and teams), view analytics reports, and issue certificates. |
| **`instructor`** | Create and manage courses, lessons, quizzes, badges, view course-specific reports, and issue certificates. |
| **`learner`** | Default role. Browse and enroll in courses, study lessons, complete quizzes, view personal progress, earn badges, and download certificates. |

> [!NOTE]
> - The **first registered user** in the system is automatically granted the `admin` role.
> - The registration portal allows selecting `learner`, `instructor`, or `manager` roles, but the `admin` role is protected and can only be assigned by promoting an existing user via the Admin Console.

---

## 🌟 Key Features

- **🔐 Secure Authentication**: Token-based JWT authorization with persistent sessions.
- **📚 Course Builder**: Structured courses containing multiple lessons and interactive content.
- **📝 Assessment Engine**: Flexible quiz generation, customizable passing scores, and attempt histories.
- **📊 Organizational Mapping**: Support for dividing users into specific Departments and Teams.
- **🏷️ Badges & Rewards**: Custom badges that can be automatically awarded to learners upon course or quiz completion.
- **⚖️ Compliance Monitoring**: Rule-based compliance targeting specific departments or roles with automated tracking.
- **📜 Certificates**: Automatic PDF or web-viewable certificates issued upon successful course completion.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB](https://www.mongodb.com/) running locally or a remote MongoDB Atlas URI.

### 1️⃣ Install Dependencies

Install dependencies for both the backend server and the frontend client:

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 2️⃣ Configure Environment Variables

Create a `.env` file in the `server` directory:

```bash
cd server
cp .env.example .env
```

Open the newly created `.env` file and verify or update the variables:

```env
PORT=4000
MONGO_URL=mongodb://localhost:27017/lms
JWT_SECRET=your_jwt_secret_key_here

# Optional: Bootstrap an admin account automatically on first startup
SEED_ADMIN_EMAIL=admin@corp.local
SEED_ADMIN_PASSWORD=Admin123!
```

### 3️⃣ Running the Application

Start both the API server and the Vite development server.

#### Start the Server API
```bash
cd server
npm run dev
```
*The API will be available at `http://localhost:4000`.*

#### Start the Frontend Client
```bash
cd client
npm run dev
```
*The client will be available at `http://localhost:5173`.*

---

## 🗃️ Database Models & Schema

The system uses MongoDB with Mongoose to represent LMS data:

- **`User`**: Account metadata, password hashes, and user roles (`admin`, `manager`, `instructor`, `learner`).
- **`Course`**: Course titles, descriptions, and ownership details.
- **`Lesson`**: Core training modules associated with courses.
- **`Enrollment`**: Links a `User` to a `Course`, tracking the status (`active`, `completed`).
- **`Progress`**: Detailed lesson-level tracking for each learner.
- **`Quiz` & `QuizQuestion`**: Assessments consisting of multiple-choice questions.
- **`QuizAttempt`**: Stores user submissions, scores, and pass status.
- **`Department` & `Team`**: Organization hierarchies mapping learners to business units.
- **`ComplianceRule`**: Defines compliance requirements (e.g., "All Sales team members must take the Compliance course").
- **`Badge` & `UserBadge`**: Gamification badges earned by learners.
- **`Certificate`**: Records of course completions and issue credentials.

---

## 🔌 API Endpoints Summary

| Endpoint | Method | Role Restriction | Description |
| :--- | :--- | :--- | :--- |
| `/api/auth/register` | `POST` | Public | Registers a new user. |
| `/api/auth/login` | `POST` | Public | Authenticates and returns a JWT token. |
| `/api/users` | `GET`/`PUT` | `admin` | View and manage user accounts and promote roles. |
| `/api/courses` | `GET` | Authenticated | View all courses. |
| `/api/courses` | `POST`/`PUT`/`DELETE` | `admin`, `instructor` | Create, edit, and delete courses. |
| `/api/lessons` | `POST`/`PUT`/`DELETE` | `admin`, `instructor` | Manage lessons inside courses. |
| `/api/quizzes` | `GET`/`POST`/`PUT` | Authenticated / Staff | Manage and retrieve course quizzes. |
| `/api/enrollments` | `POST` | Authenticated | Enroll in a course. |
| `/api/compliance` | `GET`/`POST` | `admin`, `manager` | Manage target compliance requirements. |
| `/api/reports` | `GET` | `admin`, `manager`, `instructor` | Retrieve platform-wide engagement and completion reports. |

---

## 📸 Screenshots & UI Showcase

*This section showcases the user interface of the Corporate LMS. Add your screenshots to the paths below to display them:*

### 📊 Admin Dashboard
![Admin Dashboard](docs/screenshots/dashboard.png)
*A high-level analytics overview for admins and managers to track registrations, compliance rates, active enrollments, and top-performing courses.*

### 📚 Course Catalog & Learning Portal
![Course Catalog](docs/screenshots/courses.png)
*Learner catalog for browsing available courses, viewing progress bars, and starting interactive learning paths.*

### 👥 User & Role Management
![User Management](docs/screenshots/users.png)
*Admin panel to manage registrations, assign departments, and promote or demote roles.*

### ⚖️ Compliance & Governance
![Compliance Rules](docs/screenshots/compliance.png)
*Dashboard for setting regulatory training standards and tracking team completion rates.*

### 📈 Reports & Analytics
![Reports Panel](docs/screenshots/reports.png)
*Detailed CSV/table reports tracking enrollment milestones, quiz scores, and certificate completions.*

