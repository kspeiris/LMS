import { useEffect, useState } from "react";
import { ShieldCheck, Plus, Building2, UserCog, Clock } from "lucide-react";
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
  Modal,
  Field,
  Input,
  EmptyState,
} from "../components/ui";
import { getComplianceRules } from "../api.js";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Compliance() {
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const { can } = useAuth();
  const [newRule, setNewRule] = useState({
    courseId: "",
    role: "",
    departmentId: "",
    dueDays: 30,
  });

  useEffect(() => {
    getComplianceRules()
      .then((res) => setRules(Array.isArray(res) ? res : []))
      .finally(() => setLoading(false));
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const rule = {
      ...newRule,
      _id: `local-${Date.now()}`,
      role: newRule.role || "Every Employee",
      departmentId: newRule.departmentId || "All Departments",
    };
    setRules((prev) => [rule, ...prev]);
    setNewRule({ courseId: "", role: "", departmentId: "", dueDays: 30 });
    setShowForm(false);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Governance"
        icon={<ShieldCheck size={22} />}
        title="Compliance Rules"
        description="Define mandatory training requirements based on roles and departments."
        actions={
          can("compliance:manage") && (
            <Button onClick={() => setShowForm(true)}>
              <Plus size={16} /> Create Rule
            </Button>
          )
        }
      />

      <Card className="p-0 overflow-hidden">
        {loading ? (
          <div className="space-y-3 p-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="skeleton h-12 rounded-xl" />
            ))}
          </div>
        ) : rules.length === 0 ? (
          <EmptyState
            icon={<ShieldCheck size={30} />}
            title="No compliance rules defined"
            description="Create a rule to mandate training for specific roles or departments."
          />
        ) : (
          <Table>
            <THead>
              <tr>
                <Th>Target Course</Th>
                <Th>Required Role</Th>
                <Th>Department</Th>
                <Th>Deadline</Th>
              </tr>
            </THead>
            <TBody>
              {rules.map((rule) => (
                <tr
                  key={rule._id || rule.id}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                  <Td>
                    <code className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">
                      {rule.courseId}
                    </code>
                  </Td>
                  <Td>
                    <Badge variant="primary">
                      <UserCog size={12} /> {rule.role || "Every Employee"}
                    </Badge>
                  </Td>
                  <Td>
                    <span className="inline-flex items-center gap-1.5 text-sm text-slate-600">
                      <Building2 size={15} className="text-slate-400" />
                      {rule.departmentId || "All Departments"}
                    </span>
                  </Td>
                  <Td>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700">
                      <Clock size={15} className="text-slate-400" />
                      Within <strong>{rule.dueDays} days</strong>
                    </span>
                  </Td>
                </tr>
              ))}
            </TBody>
          </Table>
        )}
      </Card>

      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title="Create Compliance Rule"
        description="Mandate training for a role or department."
        icon={<ShieldCheck size={20} />}
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowForm(false)}>
              Cancel
            </Button>
            <Button type="submit" form="rule-form" variant="gradient">
              Create Rule
            </Button>
          </>
        }
      >
        <form id="rule-form" onSubmit={handleSubmit} className="space-y-4">
          <Field label="Target Course ID" required>
            <Input
              required
              value={newRule.courseId}
              onChange={(e) =>
                setNewRule({ ...newRule, courseId: e.target.value })
              }
              placeholder="e.g. 64f1...c9"
            />
          </Field>
          <Field label="Required Role">
            <Input
              value={newRule.role}
              onChange={(e) => setNewRule({ ...newRule, role: e.target.value })}
              placeholder="e.g. learner (leave blank for all)"
            />
          </Field>
          <Field label="Department">
            <Input
              value={newRule.departmentId}
              onChange={(e) =>
                setNewRule({ ...newRule, departmentId: e.target.value })
              }
              placeholder="e.g. 64f2...d0 (leave blank for all)"
            />
          </Field>
          <Field label="Deadline (days)">
            <Input
              type="number"
              min={1}
              value={newRule.dueDays}
              onChange={(e) =>
                setNewRule({ ...newRule, dueDays: parseInt(e.target.value) })
              }
            />
          </Field>
        </form>
      </Modal>
    </div>
  );
}
