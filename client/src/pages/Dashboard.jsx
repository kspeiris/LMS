import { useNavigate, Link } from "react-router-dom";
import {
  BookOpen,
  TrendingUp,
  FileText,
  Award,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import {
  Card,
  Badge,
  StatCard,
  ProgressBar,
  Button,
  EmptyState,
} from "../components/ui";

export default function Dashboard({
  courses = [],
  progress = [],
  badges = [],
  certificates = [],
}) {
  const navigate = useNavigate();
  const safeCourses = Array.isArray(courses) ? courses : [];
  const safeProgress = Array.isArray(progress) ? progress : [];
  const safeBadges = Array.isArray(badges) ? badges : [];
  const safeCertificates = Array.isArray(certificates) ? certificates : [];

  const stats = [
    {
      label: "Active Courses",
      value: safeCourses.length,
      icon: <BookOpen size={24} />,
      accent: "brand",
    },
    {
      label: "In Progress",
      value: safeProgress.length,
      icon: <TrendingUp size={24} />,
      accent: "emerald",
    },
    {
      label: "Certificates",
      value: safeCertificates.length,
      icon: <FileText size={24} />,
      accent: "amber",
    },
    {
      label: "Badges Earned",
      value: safeBadges.length,
      icon: <Award size={24} />,
      accent: "rose",
    },
  ];

  const totalPossible = safeCourses.length * 100;
  const currentTotal = safeProgress.reduce(
    (sum, p) => sum + (p.percentComplete ?? p.percent ?? 0),
    0
  );
  const completionRate =
    totalPossible > 0 ? Math.round((currentTotal / totalPossible) * 100) : 0;

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-brand-900 p-8 sm:p-10 shadow-soft">
        <div className="pointer-events-none absolute -top-24 -right-16 w-80 h-80 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-300 bg-white/10 px-3 py-1 rounded-full ring-1 ring-inset ring-white/10">
            <Sparkles size={13} /> Learning Portal
          </span>
          <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Welcome back!
          </h1>
          <p className="mt-2 text-slate-300 leading-relaxed text-sm sm:text-base">
            Your learning journey is on track. You have completed{" "}
            <span className="text-white font-semibold">{completionRate}%</span> of
            your current course load.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              variant="gradient"
              size="md"
              onClick={() => navigate("/courses")}
            >
              Browse Courses <ArrowRight size={16} />
            </Button>
            {safeCertificates.length > 0 && (
              <Button
                variant="secondary"
                size="md"
                className="bg-white/10 text-white border-white/15 hover:bg-white/20"
                onClick={() => navigate("/certificates")}
              >
                View Certificates
              </Button>
            )}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-900">Your Courses</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/courses")}
            >
              View all <ArrowRight size={14} />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {safeCourses.slice(0, 4).map((course) => {
              const courseProgress =
                safeProgress.find(
                  (p) => (p.courseId?._id || p.courseId) === (course._id || course.id)
                )?.percentComplete ??
                safeProgress.find((p) => p.courseId === (course._id || course.id))
                  ?.percent ??
                0;
              return (
                <Card key={course._id || course.id} hover className="p-6 flex flex-col">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center ring-1 ring-inset ring-brand-100">
                      <BookOpen size={18} />
                    </span>
                    <Badge
                      variant={
                        course.status === "published" ? "success" : "warning"
                      }
                      dot
                    >
                      {course.status}
                    </Badge>
                  </div>
                  <h3 className="font-bold text-slate-900 text-base line-clamp-1">
                    {course.title}
                  </h3>
                  <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed mt-1 mb-4 flex-1">
                    {course.description}
                  </p>
                  <div className="space-y-3">
                    <ProgressBar value={courseProgress} size="sm" />
                    <Link
                      to={`/study/${course._id || course.id}`}
                      className="block w-full text-center bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold py-2.5 rounded-xl transition-all duration-200"
                    >
                      Continue Learning
                    </Link>
                  </div>
                </Card>
              );
            })}
            {safeCourses.length === 0 && (
              <div className="col-span-full">
                <EmptyState
                  icon={<BookOpen size={28} />}
                  title="No courses yet"
                  description="Courses assigned to you will appear here."
                />
              </div>
            )}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Recent Progress</h2>
          <Card className="overflow-hidden">
            <div className="divide-y divide-slate-100 max-h-[420px] overflow-y-auto custom-scrollbar">
              {safeProgress.map((item) => {
                const pct = item.percentComplete ?? item.percent ?? 0;
                const courseTitle =
                  item.courseId?.title ||
                  (typeof item.courseId === "string" ? item.courseId : "Course");
                return (
                  <div key={item._id || item.id} className="p-5 hover:bg-slate-50/60 transition-colors">
                    <div className="flex justify-between items-center gap-4 mb-2.5">
                      <span className="text-sm font-semibold text-slate-700 truncate">
                        {courseTitle}
                      </span>
                      <span className="text-xs font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-md shrink-0">
                        {pct}%
                      </span>
                    </div>
                    <ProgressBar value={pct} size="sm" />
                  </div>
                );
              })}
              {safeProgress.length === 0 && (
                <div className="p-10 text-center text-slate-400 text-sm flex flex-col items-center gap-2">
                  <CheckCircle2 size={28} className="text-slate-300" />
                  No progress recorded yet. Start a course to see it here!
                </div>
              )}
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
