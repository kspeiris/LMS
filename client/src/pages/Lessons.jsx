import { useEffect, useState } from "react";
import { BookOpen, Hash, Layers } from "lucide-react";
import {
  PageHeader,
  Card,
  Table,
  THead,
  Th,
  TBody,
  Td,
  Badge,
  EmptyState,
} from "../components/ui";
import { getLessons } from "../api.js";

export default function Lessons() {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLessons()
      .then((res) => setLessons(Array.isArray(res) ? res : []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Content"
        icon={<BookOpen size={22} />}
        title="Global Lesson Index"
        description="A master list of all training content across the platform."
      />

      <Card className="p-0 overflow-hidden">
        {loading ? (
          <div className="space-y-3 p-6">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="skeleton h-12 rounded-xl" />
            ))}
          </div>
        ) : lessons.length === 0 ? (
          <EmptyState
            icon={<Layers size={28} />}
            title="No lessons found"
            description="Lessons created across courses will appear here."
          />
        ) : (
          <Table>
            <THead>
              <tr>
                <Th>Lesson Title</Th>
                <Th>Parent Course</Th>
                <Th>Order</Th>
                <Th className="text-right">Actions</Th>
              </tr>
            </THead>
            <TBody>
              {lessons.map((lesson) => (
                <tr key={lesson._id || lesson.id} className="hover:bg-slate-50/70 transition-colors">
                  <Td>
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center ring-1 ring-inset ring-brand-100">
                        <BookOpen size={16} />
                      </span>
                      <span className="font-semibold text-slate-900">
                        {lesson.title}
                      </span>
                    </div>
                  </Td>
                  <Td>
                    <code className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">
                      {lesson.courseId}
                    </code>
                  </Td>
                  <Td>
                    <Badge variant="neutral">
                      <Hash size={12} /> {lesson.sortOrder || 0}
                    </Badge>
                  </Td>
                  <Td className="text-right">
                    <button className="text-sm font-semibold text-brand-600 hover:text-brand-500 transition-colors">
                      Edit
                    </button>
                  </Td>
                </tr>
              ))}
            </TBody>
          </Table>
        )}
      </Card>
    </div>
  );
}
