import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, BookOpen, ArrowRight, Library } from "lucide-react";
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
import { getCourses, createCourse } from "../api.js";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Courses() {
  const navigate = useNavigate();
  const { can } = useAuth();
  const [courses, setCourses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newCourse, setNewCourse] = useState({ title: "", description: "" });

  useEffect(() => {
    refresh();
  }, []);

  async function refresh() {
    const data = await getCourses();
    setCourses(Array.isArray(data) ? data : []);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await createCourse(newCourse);
      setNewCourse({ title: "", description: "" });
      setShowForm(false);
      await refresh();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Catalog"
        icon={<Library size={22} />}
        title="Courses"
        description="Manage and browse the available learning paths."
        actions={
          can("course:manage") && (
            <Button onClick={() => setShowForm(true)}>
              <Plus size={16} /> Add Course
            </Button>
          )
        }
      />

      {courses.length === 0 ? (
        <Card className="py-2">
          <EmptyState
            icon={<BookOpen size={30} />}
            title="No courses available"
            description="Create your first course to start building learning paths."
            action={
              can("course:manage") && (
                <Button onClick={() => setShowForm(true)}>
                  <Plus size={16} /> Add Course
                </Button>
              )
            }
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.map((course) => (
            <Card
              key={course._id || course.id}
              hover
              className="p-6 flex flex-col cursor-pointer"
              onClick={() => navigate(`/courses/${course._id || course.id}`)}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-500 to-blue-600 text-white flex items-center justify-center shadow-sm">
                  <BookOpen size={20} />
                </span>
                <Badge
                  variant={course.status === "published" ? "success" : "warning"}
                  dot
                >
                  {course.status}
                </Badge>
              </div>
              <h3 className="font-bold text-slate-900 text-lg line-clamp-1">
                {course.title}
              </h3>
              <p className="text-sm text-slate-500 line-clamp-3 leading-relaxed mt-1 mb-5 flex-1">
                {course.description || "No description provided."}
              </p>
              <div className="flex items-center justify-between text-sm font-semibold text-brand-600 group-hover:text-brand-500">
                <span>Manage Content</span>
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title="Create New Course"
        description="Add a new learning path to the catalog."
        icon={<Plus size={20} />}
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowForm(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              form="course-form"
              disabled={saving}
              variant="gradient"
            >
              {saving ? "Saving..." : "Save Course"}
            </Button>
          </>
        }
      >
        <form id="course-form" onSubmit={handleSubmit} className="space-y-4">
          <Field label="Title" required>
            <Input
              required
              value={newCourse.title}
              onChange={(e) =>
                setNewCourse({ ...newCourse, title: e.target.value })
              }
              placeholder="e.g. Employee Compliance 2024"
            />
          </Field>
          <Field label="Description">
            <Textarea
              value={newCourse.description}
              onChange={(e) =>
                setNewCourse({ ...newCourse, description: e.target.value })
              }
              placeholder="Brief overview of the course"
            />
          </Field>
        </form>
      </Modal>
    </div>
  );
}
