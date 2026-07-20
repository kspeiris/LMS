import { useEffect, useState } from "react";
import {
  FileText,
  Download,
  CalendarDays,
  CheckCircle2,
  Infinity as InfinityIcon,
} from "lucide-react";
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
import { getCertificates } from "../api.js";

export default function Certificates() {
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCertificates()
      .then((res) => setCerts(Array.isArray(res) ? res : []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Recognition"
        icon={<FileText size={22} />}
        title="Your Certificates"
        description="Official recognition of your training achievements and skills."
        actions={
          <Button variant="secondary">
            <Download size={16} /> Download All
          </Button>
        }
      />

      <Card className="p-0 overflow-hidden">
        {loading ? (
          <div className="space-y-3 p-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="skeleton h-12 rounded-xl" />
            ))}
          </div>
        ) : certs.length === 0 ? (
          <EmptyState
            icon={<FileText size={30} />}
            title="No certificates issued yet"
            description="Complete a course to earn your first certificate!"
          />
        ) : (
          <Table>
            <THead>
              <tr>
                <Th>Course</Th>
                <Th>Certified Score</Th>
                <Th>Issue Date</Th>
                <Th>Valid Until</Th>
                <Th className="text-right">Actions</Th>
              </tr>
            </THead>
            <TBody>
              {certs.map((cert) => (
                <tr
                  key={cert._id || cert.id}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                  <Td>
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center ring-1 ring-inset ring-emerald-100">
                        <CheckCircle2 size={16} />
                      </span>
                      <code className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">
                        {cert.courseId}
                      </code>
                    </div>
                  </Td>
                  <Td>
                    <Badge variant="success">
                      {cert.score ? `${cert.score}%` : "PASSED"}
                    </Badge>
                  </Td>
                  <Td>
                    <span className="inline-flex items-center gap-1.5 text-sm text-slate-600">
                      <CalendarDays size={15} className="text-slate-400" />
                      {cert.issuedAt
                        ? new Date(cert.issuedAt).toLocaleDateString(undefined, {
                            dateStyle: "medium",
                          })
                        : "-"}
                    </span>
                  </Td>
                  <Td>
                    <span className="inline-flex items-center gap-1.5 text-sm text-slate-600">
                      {cert.expiresAt ? (
                        <>
                          <CalendarDays size={15} className="text-slate-400" />
                          {new Date(cert.expiresAt).toLocaleDateString(undefined, {
                            dateStyle: "medium",
                          })}
                        </>
                      ) : (
                        <>
                          <InfinityIcon size={15} className="text-slate-400" />
                          Lifetime
                        </>
                      )}
                    </span>
                  </Td>
                  <Td className="text-right">
                    <Button variant="secondary" size="sm">
                      <Download size={14} /> View PDF
                    </Button>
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
