import { useEffect, useState } from "react";
import { BarChart3, ShieldCheck, Activity, Download } from "lucide-react";
import {
  PageHeader,
  Card,
  Table,
  THead,
  Th,
  TBody,
  Td,
  Button,
  ProgressBar,
  EmptyState,
} from "../components/ui";
import { getReportCompliance, getReportEngagement } from "../api.js";

export default function Reports() {
  const [compliance, setCompliance] = useState([]);
  const [engagement, setEngagement] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getReportCompliance().then((res) => setCompliance(Array.isArray(res) ? res : [])),
      getReportEngagement().then((res) => setEngagement(Array.isArray(res) ? res : [])),
    ]).finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Analytics"
        icon={<BarChart3 size={22} />}
        title="Insight Reports"
        description="Analyze training effectiveness and employee engagement."
        actions={
          <Button variant="secondary">
            <Download size={16} /> Export CSV
          </Button>
        }
      />

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <ShieldCheck size={18} className="text-brand-600" /> Compliance Overview
        </h2>
        <Card className="p-0 overflow-hidden">
          {loading ? (
            <div className="space-y-3 p-6">
              {[0, 1, 2].map((i) => (
                <div key={i} className="skeleton h-12 rounded-xl" />
              ))}
            </div>
          ) : compliance.length === 0 ? (
            <EmptyState
              icon={<ShieldCheck size={28} />}
              title="No compliance data available"
            />
          ) : (
            <Table>
              <THead>
                <tr>
                  <Th>Course</Th>
                  <Th>Total Enrollments</Th>
                  <Th className="w-64">Completion Rate</Th>
                </tr>
              </THead>
              <TBody>
                {compliance.map((row) => {
                  const rate =
                    row.enrollments > 0
                      ? Math.round((row.completed / row.enrollments) * 100)
                      : 0;
                  return (
                    <tr
                      key={row.courseId}
                      className="hover:bg-slate-50/70 transition-colors"
                    >
                      <Td>
                        <span className="font-semibold text-slate-900">
                          {row.title}
                        </span>
                      </Td>
                      <Td>{row.enrollments}</Td>
                      <Td>
                        <ProgressBar
                          value={rate}
                          size="sm"
                          variant="emerald"
                          showLabel
                        />
                      </Td>
                    </tr>
                  );
                })}
              </TBody>
            </Table>
          )}
        </Card>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Activity size={18} className="text-brand-600" /> User Engagement
        </h2>
        <Card className="p-0 overflow-hidden">
          {loading ? (
            <div className="space-y-3 p-6">
              {[0, 1, 2].map((i) => (
                <div key={i} className="skeleton h-12 rounded-xl" />
              ))}
            </div>
          ) : engagement.length === 0 ? (
            <EmptyState
              icon={<Activity size={28} />}
              title="No engagement data available"
            />
          ) : (
            <Table>
              <THead>
                <tr>
                  <Th>Employee</Th>
                  <Th>Courses</Th>
                  <Th>Avg. Progress</Th>
                </tr>
              </THead>
              <TBody>
                {engagement.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <Td>
                      <div className="font-semibold text-slate-900">{row.name}</div>
                      <div className="text-xs text-slate-400">{row.email}</div>
                    </Td>
                    <Td>{row.enrolledCourses}</Td>
                    <Td>
                      <span className="font-bold text-brand-600">
                        {Math.round(row.avgProgress)}%
                      </span>
                    </Td>
                  </tr>
                ))}
              </TBody>
            </Table>
          )}
        </Card>
      </section>
    </div>
  );
}
