import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  ListChecks,
  GraduationCap,
} from "lucide-react";
import {
  Card,
  Button,
  ProgressBar,
  Badge,
} from "../components/ui";
import { getLessons, getCourses, updateProgress } from "../api.js";

export default function StudyPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const allCourses = await getCourses();
      const safeCourses = Array.isArray(allCourses) ? allCourses : [];
      setCourse(safeCourses.find((c) => (c._id || c.id) === courseId) || null);

      const lessonData = await getLessons(courseId);
      setLessons(Array.isArray(lessonData) ? lessonData : []);
      setLoading(false);
    })();
  }, [courseId]);

  async function markComplete() {
    const percent = Math.round(((currentIdx + 1) / lessons.length) * 100);
    try {
      await updateProgress(courseId, percent);
    } catch {
      /* best-effort */
    }

    if (currentIdx < lessons.length - 1) {
      setCurrentIdx(currentIdx + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/courses");
    }
  }

  if (loading) {
    return (
      <Card className="animate-fadeIn">
        <div className="space-y-4 p-2">
          <div className="skeleton h-8 w-1/3 rounded-lg" />
          <div className="skeleton h-64 rounded-xl" />
        </div>
      </Card>
    );
  }

  if (!course || lessons.length === 0)
    return (
      <Card className="p-10 text-center text-slate-500">Loading lesson...</Card>
    );

  const currentLesson = lessons[currentIdx];
  const progress = ((currentIdx + 1) / lessons.length) * 100;

  return (
    <div className="space-y-6 animate-fadeIn">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-brand-600 transition-colors"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-500 to-blue-600 text-white flex items-center justify-center shadow-sm">
            <GraduationCap size={22} />
          </span>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-brand-600">
              Studying: {course.title}
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900">
              {currentLesson.title}
            </h1>
          </div>
        </div>
        <Badge variant="primary">
          Lesson {currentIdx + 1} of {lessons.length}
        </Badge>
      </div>

      <ProgressBar value={progress} size="md" />

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
        <aside className="space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-1 flex items-center gap-1.5">
            <ListChecks size={14} /> Curriculum
          </h2>
          <div className="space-y-1.5 max-h-[60vh] overflow-y-auto custom-scrollbar pr-1">
            {lessons.map((lesson, idx) => {
              const active = idx === currentIdx;
              const done = idx < currentIdx;
              return (
                <button
                  key={lesson._id || lesson.id}
                  onClick={() => setCurrentIdx(idx)}
                  className={`w-full text-left flex items-center gap-3 px-3.5 py-3 rounded-xl border transition-all duration-200 ${
                    active
                      ? "border-brand-300 bg-brand-50 ring-1 ring-brand-200"
                      : "border-slate-200 bg-white hover:border-brand-200 hover:bg-slate-50"
                  }`}
                >
                  <span
                    className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-xs font-bold ${
                      done
                        ? "bg-emerald-500 text-white"
                        : active
                        ? "bg-brand-600 text-white"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {done ? <CheckCircle2 size={14} /> : idx + 1}
                  </span>
                  <span
                    className={`text-sm font-medium truncate ${
                      active ? "text-brand-700" : "text-slate-700"
                    }`}
                  >
                    {lesson.title}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <Card className="p-8 min-h-[400px]">
          <div className="flex items-center gap-2 text-brand-600 mb-4">
            <BookOpen size={18} />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Lesson Content
            </span>
          </div>
          <div
            className="max-w-none text-slate-700 leading-8 text-[1.05rem]"
            dangerouslySetInnerHTML={{
              __html: (currentLesson.content || "").replace(/\n/g, "<br/>"),
            }}
          />
        </Card>
      </div>

      <div className="flex items-center justify-between gap-4 pt-2">
        <Button
          variant="ghost"
          onClick={() => setCurrentIdx(currentIdx - 1)}
          disabled={currentIdx === 0}
        >
          <ArrowLeft size={16} /> Previous Lesson
        </Button>

        <Button variant="gradient" onClick={markComplete}>
          {currentIdx === lessons.length - 1 ? (
            <>
              <CheckCircle2 size={16} /> Finish Course
            </>
          ) : (
            <>
              Complete & Next <ArrowRight size={16} />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
