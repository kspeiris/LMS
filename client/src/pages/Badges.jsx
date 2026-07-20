import { useEffect, useState } from "react";
import { Award, Plus, Trophy, Medal, Star } from "lucide-react";
import {
  PageHeader,
  Card,
  Button,
  Modal,
  Field,
  Input,
  Textarea,
  EmptyState,
} from "../components/ui";
import { getBadges } from "../api.js";
import { useAuth } from "../auth/AuthContext.jsx";

const accents = [
  "from-amber-400 to-orange-500",
  "from-rose-400 to-pink-500",
  "from-sky-400 to-blue-500",
  "from-emerald-400 to-teal-500",
  "from-brand-400 to-indigo-500",
  "from-violet-400 to-purple-500",
];
const icons = [Trophy, Medal, Star, Award, Trophy, Medal];

export default function Badges() {
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const { can } = useAuth();
  const [newBadge, setNewBadge] = useState({ name: "", description: "" });

  useEffect(() => {
    getBadges()
      .then((res) => setBadges(Array.isArray(res) ? res : []))
      .finally(() => setLoading(false));
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const badge = {
      ...newBadge,
      _id: `local-${Date.now()}`,
    };
    setBadges((prev) => [...prev, badge]);
    setNewBadge({ name: "", description: "" });
    setShowForm(false);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Achievements"
        icon={<Award size={22} />}
        title="Achievement Badges"
        description="Collect badges by completing courses and excelling in quizzes."
        actions={
          can("badge:manage") && (
            <Button onClick={() => setShowForm(true)}>
              <Plus size={16} /> Create Badge
            </Button>
          )
        }
      />

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="skeleton h-48 rounded-2xl" />
          ))}
        </div>
      ) : badges.length === 0 ? (
        <Card className="py-2">
          <EmptyState
            icon={<Trophy size={30} />}
            title="No badges yet"
            description="Work hard to earn your first badge!"
            action={
              can("badge:manage") && (
                <Button onClick={() => setShowForm(true)}>
                  <Plus size={16} /> Create Badge
                </Button>
              )
            }
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {badges.map((badge, index) => {
            const Icon = icons[index % icons.length];
            const accent = accents[index % accents.length];
            return (
              <Card key={badge._id || badge.id} hover className="p-6 text-center flex flex-col items-center">
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${accent} flex items-center justify-center shadow-lg shadow-slate-300/40 mb-4`}
                >
                  <Icon className="text-white" size={30} />
                </div>
                <h3 className="font-bold text-slate-900 text-base">
                  {badge.name}
                </h3>
                <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
                  {badge.description || "No description provided."}
                </p>
              </Card>
            );
          })}
        </div>
      )}

      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title="Create Badge"
        description="Design a new achievement to reward learners."
        icon={<Award size={20} />}
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowForm(false)}>
              Cancel
            </Button>
            <Button type="submit" form="badge-form" variant="gradient">
              Create Badge
            </Button>
          </>
        }
      >
        <form id="badge-form" onSubmit={handleSubmit} className="space-y-4">
          <Field label="Badge Name" required>
            <Input
              required
              value={newBadge.name}
              onChange={(e) =>
                setNewBadge({ ...newBadge, name: e.target.value })
              }
              placeholder="e.g. Compliance Champion"
            />
          </Field>
          <Field label="Description">
            <Textarea
              value={newBadge.description}
              onChange={(e) =>
                setNewBadge({ ...newBadge, description: e.target.value })
              }
              placeholder="What does this badge represent?"
            />
          </Field>
        </form>
      </Modal>
    </div>
  );
}
