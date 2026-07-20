import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Plus,
  PlayCircle,
  GraduationCap,
  HelpCircle,
  FileText,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import {
  PageHeader,
  Card,
  Badge,
  Button,
  Modal,
  Field,
  Input,
  Textarea,
  EmptyState,
} from "../components/ui";
import {
  getLessons,
  getQuizzes,
  getCourses,
  createLesson,
  enrollInCourse,
  createQuiz,
} from "../api.js";
import { useAuth } from "../auth/AuthContext.jsx";

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { can } = useAuth();
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [enrolled, setEnrolled] = useState(false);
  const [showLessonForm, setShowLessonForm] = useState(false);
  const [showQuizForm, setShowQuizForm] = useState(false);
  const [savingLesson, setSavingLesson] = useState(false);
  const [savingQuiz, setSavingQuiz] = useState(false);
  const [newLesson, setNewLesson] = useState({ title: "", content: "" });
  const [newQuiz, setNewQuiz] = useState({ title: "", passMark: 70 });

  useEffect(() => {
    refresh();
    getCourses().then((res) => {
      const list = Array.isArray(res) ? res : [];
      setCourse(list.find((c) => (c._id || c.id) === id) || null);
    });
  }, [id]);

  async function refresh() {
    getLessons(id).then((res) => setLessons(Array.isArray(res) ? res : []));
    getQuizzes(id).then((res) => setQuizzes(Array.isArray(res) ? res : []));
  }

  async function handleEnroll() {
    await enrollInCourse(id);
    setEnrolled(true);
    navigate(`/study/${id}`);
  }

  async function handleAddLesson(e) {
    e.preventDefault();
    setSavingLesson(true);
    try {
      await createLesson({ ...newLesson, courseId: id });
      setNewLesson({ title: "", content: "" });
      setShowLessonForm(false);
      await refresh();
    } finally {
      setSavingLesson(false);
    }
  }

  async function handleAddQuiz(e) {
    e.preventDefault();
    setSavingQuiz(true);
    try {
      await createQuiz({ ...newQuiz, courseId: id });
      setNewQuiz({ title: "", passMark: 70 });
      setShowQuizForm(false);
      await refresh();
    } finally {
      setSavingQuiz(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={course?.status ? `ID: ${id}` : `Course ID: ${id}`}
        icon={<GraduationCap size={22} />}
        title={course?.title || "Course Management"}
        description="Organize lessons and quizzes, and enroll learners."
        actions={
          <>
            {enrolled ? (
              <Button variant="success" onClick={() => navigate(`/study/${id}`)}>
                <PlayCircle size={16} /> Start Learning
              </Button>
            ) : (
              <Button variant="gradient" onClick={handleEnroll}>
                <PlayCircle size={16} /> Enroll Now
              </Button>
            )}
            {can("content:create") && (
              <Button variant="secondary" onClick={() => setShowLessonForm(true)}>
                <Plus size={16} /> Add Lesson
              </Button>
            )}
            {can("quiz:manage") && (
              <Button variant="secondary" onClick={() => setShowQuizForm(true)}>
                <Plus size={16} /> Add Quiz
              </Button>
            )}
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Lessons</h2>
          <div className="space-y-3">
            {lessons.map((lesson, index) => (
              <Card key={lesson._id || lesson.id} className="p-5 flex gap-4">
                <div className="w-9 h-9 shrink-0 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-slate-900">{lesson.title}</h3>
                  <p className="text-sm text-slate-500 mt-1 leading-relaxed line-clamp-2">
                    {lesson.content}
                  </p>
                </div>
              </Card>
            ))}
            {lessons.length === 0 && (
              <Card className="py-2">
                <EmptyState
                  icon={<BookOpen size={28} />}
                  title="No lessons yet"
                  description="Add lessons to build out this course."
                />
              </Card>
            )}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Quizzes</h2>
          <div className="space-y-3">
            {quizzes.map((quiz) => (
              <Card key={quiz._id || quiz.id} hover className="p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <span className="w-10 h-10 shrink-0 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center ring-1 ring-inset ring-amber-100">
                    <HelpCircle size={18} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-slate-900 truncate">
                      {quiz.title}
                    </h3>
                    <Badge variant="warning" className="mt-1">
                      {quiz.passMark}% to Pass
                    </Badge>
                  </div>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => navigate(`/quiz-player/${quiz._id || quiz.id}`)}
                >
                  Take Quiz <ArrowRight size={14} />
                </Button>
              </Card>
            ))}
            {quizzes.length === 0 && (
              <Card className="py-2">
                <EmptyState
                  icon={<HelpCircle size={28} />}
                  title="No quizzes yet"
                  description="Add a quiz to assess learner knowledge."
                />
              </Card>
            )}
          </div>
        </section>
      </div>

      <Modal
        open={showLessonForm}
        onClose={() => setShowLessonForm(false)}
        title="Add New Lesson"
        description="Create a lesson for this course."
        icon={<BookOpen size={20} />}
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowLessonForm(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              form="lesson-form"
              variant="gradient"
              disabled={savingLesson}
            >
              {savingLesson ? "Saving..." : "Save Lesson"}
            </Button>
          </>
        }
      >
        <form id="lesson-form" onSubmit={handleAddLesson} className="space-y-4">
          <Field label="Title" required>
            <Input
              required
              value={newLesson.title}
              onChange={(e) =>
                setNewLesson({ ...newLesson, title: e.target.value })
              }
              placeholder="Lesson Title"
            />
          </Field>
          <Field label="Content">
            <Textarea
              rows={4}
              value={newLesson.content}
              onChange={(e) =>
                setNewLesson({ ...newLesson, content: e.target.value })
              }
              placeholder="Lesson content or description..."
            />
          </Field>
        </form>
      </Modal>

      <Modal
        open={showQuizForm}
        onClose={() => setShowQuizForm(false)}
        title="Add New Quiz"
        description="Create an assessment for this course."
        icon={<FileText size={20} />}
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowQuizForm(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              form="quiz-form"
              variant="gradient"
              disabled={savingQuiz}
            >
              {savingQuiz ? "Creating..." : "Create Quiz"}
            </Button>
          </>
        }
      >
        <form id="quiz-form" onSubmit={handleAddQuiz} className="space-y-4">
          <Field label="Quiz Title" required>
            <Input
              required
              value={newQuiz.title}
              onChange={(e) => setNewQuiz({ ...newQuiz, title: e.target.value })}
              placeholder="e.g. Final Assessment"
            />
          </Field>
          <Field label="Passing Score (%)">
            <Input
              type="number"
              min={0}
              max={100}
              value={newQuiz.passMark}
              onChange={(e) =>
                setNewQuiz({ ...newQuiz, passMark: parseInt(e.target.value) })
              }
            />
          </Field>
        </form>
      </Modal>
    </div>
  );
}
