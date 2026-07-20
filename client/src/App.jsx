import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import {
  GraduationCap,
  Menu,
  Mail,
  Lock,
  User,
  ArrowRight,
  Loader2,
} from "lucide-react";
import {
  getCourses,
  getProgress,
  getBadges,
  getCertificates,
  login,
  register,
  getCurrentUser,
} from "./api.js";
import Sidebar from "./components/Sidebar.jsx";
import RequirePerm from "./components/RequirePerm.jsx";
import { AuthProvider } from "./auth/AuthContext.jsx";
import { ROLES, ROLE_LABELS } from "./permissions.js";
import Dashboard from "./pages/Dashboard.jsx";
import Courses from "./pages/Courses.jsx";
import CourseDetail from "./pages/CourseDetail.jsx";
import Lessons from "./pages/Lessons.jsx";
import Enrollments from "./pages/Enrollments.jsx";
import Quizzes from "./pages/Quizzes.jsx";
import Reports from "./pages/Reports.jsx";
import Users from "./pages/Users.jsx";
import Compliance from "./pages/Compliance.jsx";
import Badges from "./pages/Badges.jsx";
import Certificates from "./pages/Certificates.jsx";
import Org from "./pages/Org.jsx";
import QuizPlayer from "./pages/QuizPlayer.jsx";
import StudyPage from "./pages/StudyPage.jsx";

const REGISTER_ROLES = ROLES.filter((r) => r !== "admin");

export default function App() {
  const [courses, setCourses] = useState([]);
  const [progress, setProgress] = useState([]);
  const [badges, setBadges] = useState([]);
  const [certs, setCerts] = useState([]);
  const [user, setUser] = useState(null);
  const [authError, setAuthError] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("learner");
  const [mode, setMode] = useState("login");
  const [loading, setLoading] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [token] = useState(localStorage.getItem("lms_token"));

  useEffect(() => {
    if (!token) return;
    getCurrentUser().then(setUser);
  }, [token]);

  async function handleAuth(e) {
    e.preventDefault();
    setAuthError("");
    setLoading(true);
    try {
      const payload =
        mode === "login"
          ? await login(userEmail, password)
          : await register({
              email: userEmail,
              password,
              name,
              role: mode === "register" ? role : "learner",
            });
      if (payload.error) {
        setAuthError(payload.error);
        return;
      }
      localStorage.setItem("lms_token", payload.token);
      window.location.reload();
    } catch {
      setAuthError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSignOut() {
    localStorage.removeItem("lms_token");
    window.location.reload();
  }

  if (!token) {
    return (
      <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-brand-950 p-4 overflow-hidden">
        <div className="pointer-events-none absolute -top-32 -right-24 w-96 h-96 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative w-full max-w-md bg-slate-900/70 backdrop-blur-2xl border border-white/10 p-8 sm:p-10 rounded-3xl shadow-2xl animate-scaleIn">
          <div className="text-center space-y-5">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500 to-blue-600 flex items-center justify-center shadow-lg shadow-brand-600/40">
              <GraduationCap className="text-white" size={28} />
            </div>
            <div className="space-y-1.5">
              <h1 className="text-2xl font-extrabold tracking-tight text-white">
                Corporate LMS
              </h1>
              <p className="text-sm text-slate-400">
                {mode === "login"
                  ? "Sign in to manage learning, compliance, and progress."
                  : "Create your account to start learning today."}
              </p>
            </div>
          </div>

          <form onSubmit={handleAuth} className="mt-8 space-y-4">
            {mode === "register" && (
              <>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Full Name
                  </label>
                  <div className="relative">
                    <User
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                    />
                    <input
                      required
                      placeholder="e.g. John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-950/60 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500/40 transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Role
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500/40 transition-all"
                  >
                    {REGISTER_ROLES.map((r) => (
                      <option key={r} value={r} className="bg-slate-900">
                        {ROLE_LABELS[r]}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Work Email
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <input
                  required
                  type="email"
                  placeholder="email@company.com"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500/40 transition-all"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <input
                  required
                  placeholder="••••••••"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500/40 transition-all"
                />
              </div>
            </div>

            {authError && (
              <div className="text-xs font-medium text-rose-300 bg-rose-500/10 border border-rose-500/20 rounded-xl p-3">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-600 to-blue-600 hover:from-brand-500 hover:to-blue-500 text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-brand-600/30 transition-all text-sm disabled:opacity-70"
            >
              {loading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <>
                  {mode === "login" ? "Login to Dashboard" : "Create Account"}
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <button
            className="w-full text-center text-xs text-slate-400 hover:text-white transition-colors mt-5"
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setAuthError("");
            }}
          >
            {mode === "login"
              ? "New here? Create an account"
              : "Already have an account? Sign in"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <AuthProvider user={user} setUser={setUser} logout={handleSignOut}>
        <div className="flex min-h-screen bg-slate-50 text-slate-900">
          <Sidebar
            user={user}
            onSignOut={handleSignOut}
            mobileOpen={mobileOpen}
            setMobileOpen={setMobileOpen}
          />

          <div className="flex-1 min-w-0 flex flex-col">
            <div className="lg:hidden sticky top-0 z-30 flex items-center gap-3 px-4 h-16 bg-white/80 backdrop-blur border-b border-slate-200">
              <button
                onClick={() => setMobileOpen(true)}
                className="p-2 rounded-xl text-slate-600 hover:bg-slate-100"
                aria-label="Open menu"
              >
                <Menu size={22} />
              </button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-blue-600 flex items-center justify-center">
                  <GraduationCap className="text-white" size={18} />
                </div>
                <span className="font-bold text-slate-900">CorpLMS</span>
              </div>
            </div>

            <main className="flex-1 w-full px-4 sm:px-6 lg:px-10 py-6 lg:py-8 animate-fadeIn">
              <div className="mx-auto w-full max-w-7xl">
                <Routes>
                  <Route
                    path="/"
                    element={
                      <Dashboard
                        courses={courses}
                        progress={progress}
                        badges={badges}
                        certificates={certs}
                      />
                    }
                  />
                  <Route path="/courses" element={<Courses />} />
                  <Route path="/courses/:id" element={<CourseDetail />} />
                  <Route path="/lessons" element={<Lessons />} />
                  <Route path="/enrollments" element={<Enrollments />} />
                  <Route path="/quizzes" element={<Quizzes />} />
                  <Route
                    path="/reports"
                    element={
                      <RequirePerm action="report:view">
                        <Reports />
                      </RequirePerm>
                    }
                  />
                  <Route
                    path="/users"
                    element={
                      <RequirePerm action="user:manage">
                        <Users />
                      </RequirePerm>
                    }
                  />
                  <Route
                    path="/org"
                    element={
                      <RequirePerm action="org:manage">
                        <Org />
                      </RequirePerm>
                    }
                  />
                  <Route
                    path="/compliance"
                    element={
                      <RequirePerm action="compliance:manage">
                        <Compliance />
                      </RequirePerm>
                    }
                  />
                  <Route path="/badges" element={<Badges />} />
                  <Route path="/certificates" element={<Certificates />} />
                  <Route path="/quiz-player/:id" element={<QuizPlayer />} />
                  <Route path="/study/:courseId" element={<StudyPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </div>
            </main>
          </div>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}
