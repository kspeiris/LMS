import { useEffect, useState } from "react";
import { ClipboardList, Users, CalendarClock, UserPlus } from "lucide-react";
import {
  PageHeader,
  Card,
  Table,
  THead,
  Th,
  TBody,
  Td,
  Badge,
  Button,
  EmptyState,
} from "../components/ui";
import { getEnrollments } from "../api.js";
import { useAuth } from "../auth/AuthContext.jsx";

function statusVariant(status) {
  switch (status) {
    case "completed":
      return "success";
    case "in-progress":
      return "info";
    case "overdue":
      return "danger";
    default:
      return "warning";
  }
}

export default function Enrollments() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const { can } = useAuth();

  useEffect(() => {
    getEnrollments()
      .then((res) => setEnrollments(Array.isArray(res) ? res : []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Administration"
        icon={<ClipboardList size={22} />}
        title="Course Enrollments"
        description="Monitor employee enrollment status and deadlines."
        actions={
          can("enrollment:manage") && (
            <Button variant="gradient">
              <UserPlus size={16} /> Bulk Enroll
            </Button>
          )
        }
      />

      <Card className="p-0 overflow-hidden">
        {loading ? (
          <div className="space-y-3 p-6">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="skeleton h-12 rounded-xl" />
            ))}
          </div>
        ) : enrollments.length === 0 ? (
          <EmptyState
            icon={<Users size={28} />}
            title="No enrollments found"
            description="Enrollments will appear here once learners are assigned."
          />
        ) : (
          <Table>
            <THead>
              <tr>
                <Th>Employee ID</Th>
                <Th>Course ID</Th>
                <Th>Status</Th>
                <Th>Due Date</Th>
              </tr>
            </THead>
            <TBody>
              {enrollments.map((enrollment) => (
                <tr
                  key={enrollment._id || enrollment.id}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                  <Td>
                    <code className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">
                      {enrollment.userId}
                    </code>
                  </Td>
                  <Td>
                    <code className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">
                      {enrollment.courseId}
                    </code>
                  </Td>
                  <Td>
                    <Badge variant={statusVariant(enrollment.status)} dot>
                      {enrollment.status}
                    </Badge>
                  </Td>
                  <Td>
                    {enrollment.dueDate ? (
                      <span className="inline-flex items-center gap-1.5 text-sm text-slate-600">
                        <CalendarClock size={15} className="text-slate-400" />
                        {new Date(enrollment.dueDate).toLocaleDateString(undefined, {
                          dateStyle: "medium",
                        })}
                      </span>
                    ) : (
                      <span className="text-sm text-slate-400">No deadline</span>
                    )}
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
