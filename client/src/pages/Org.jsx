import { useEffect, useState } from "react";
import { Building2, Users, Plus, Network, Layers } from "lucide-react";
import {
  PageHeader,
  Card,
  Badge,
  Button,
  Modal,
  Field,
  Input,
  EmptyState,
} from "../components/ui";
import { getDepartments, getTeams } from "../api.js";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Org() {
  const [departments, setDepartments] = useState([]);
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDept, setShowDept] = useState(false);
  const [showTeam, setShowTeam] = useState(false);
  const { can } = useAuth();
  const [deptName, setDeptName] = useState("");
  const [teamName, setTeamName] = useState("");

  useEffect(() => {
    Promise.all([
      getDepartments().then((res) =>
        setDepartments(Array.isArray(res) ? res : [])
      ),
      getTeams().then((res) => setTeams(Array.isArray(res) ? res : [])),
    ]).finally(() => setLoading(false));
  }, []);

  function addDept(e) {
    e.preventDefault();
    setDepartments((prev) => [
      { _id: `local-${Date.now()}`, name: deptName },
      ...prev,
    ]);
    setDeptName("");
    setShowDept(false);
  }

  function addTeam(e) {
    e.preventDefault();
    setTeams((prev) => [{ _id: `local-${Date.now()}`, name: teamName }, ...prev]);
    setTeamName("");
    setShowTeam(false);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Structure"
        icon={<Building2 size={22} />}
        title="Corporate Structure"
        description="Organize employees into departments and specialized teams."
        actions={
          <>
            {can("org:manage") && (
              <Button variant="secondary" onClick={() => setShowDept(true)}>
                <Plus size={16} /> Add Department
              </Button>
            )}
            {can("org:manage") && (
              <Button variant="gradient" onClick={() => setShowTeam(true)}>
                <Plus size={16} /> New Team
              </Button>
            )}
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Layers size={18} className="text-brand-600" /> Departments
          </h2>
          <div className="space-y-3">
            {loading ? (
              [0, 1].map((i) => <div key={i} className="skeleton h-20 rounded-2xl" />)
            ) : departments.length === 0 ? (
              <Card className="py-2">
                <EmptyState
                  icon={<Building2 size={26} />}
                  title="No departments configured"
                />
              </Card>
            ) : (
              departments.map((dep) => (
                <Card key={dep._id || dep.id} className="p-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-11 h-11 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center ring-1 ring-inset ring-brand-100 shrink-0">
                      <Building2 size={20} />
                    </span>
                    <h3 className="font-semibold text-slate-900 truncate">
                      {dep.name}
                    </h3>
                  </div>
                  <Badge variant="neutral">
                    <Network size={12} />{" "}
                    {teams.filter((t) => t.departmentId === dep._id).length} Teams
                  </Badge>
                </Card>
              ))
            )}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Users size={18} className="text-brand-600" /> Teams
          </h2>
          <div className="space-y-3">
            {loading ? (
              [0, 1].map((i) => <div key={i} className="skeleton h-20 rounded-2xl" />)
            ) : teams.length === 0 ? (
              <Card className="py-2">
                <EmptyState
                  icon={<Users size={26} />}
                  title="No teams found"
                />
              </Card>
            ) : (
              teams.map((team) => (
                <Card key={team._id || team.id} className="p-5">
                  <div className="flex items-center gap-3">
                    <span className="w-11 h-11 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center ring-1 ring-inset ring-sky-100 shrink-0">
                      <Users size={20} />
                    </span>
                    <div>
                      <h3 className="font-semibold text-slate-900">{team.name}</h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {departments.find((d) => d._id === team.departmentId)
                          ?.name || "Direct reporting"}
                      </p>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </section>
      </div>

      <Modal
        open={showDept}
        onClose={() => setShowDept(false)}
        title="Add Department"
        icon={<Building2 size={20} />}
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowDept(false)}>
              Cancel
            </Button>
            <Button type="submit" form="dept-form" variant="gradient">
              Add Department
            </Button>
          </>
        }
      >
        <form id="dept-form" onSubmit={addDept} className="space-y-4">
          <Field label="Department Name" required>
            <Input
              required
              value={deptName}
              onChange={(e) => setDeptName(e.target.value)}
              placeholder="e.g. Engineering"
            />
          </Field>
        </form>
      </Modal>

      <Modal
        open={showTeam}
        onClose={() => setShowTeam(false)}
        title="New Team"
        icon={<Users size={20} />}
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowTeam(false)}>
              Cancel
            </Button>
            <Button type="submit" form="team-form" variant="gradient">
              Create Team
            </Button>
          </>
        }
      >
        <form id="team-form" onSubmit={addTeam} className="space-y-4">
          <Field label="Team Name" required>
            <Input
              required
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="e.g. Frontend Guild"
            />
          </Field>
        </form>
      </Modal>
    </div>
  );
}
