import { useNavigate } from "react-router-dom";
import { Lock, ArrowLeft } from "lucide-react";
import { useAuth } from "../auth/AuthContext.jsx";
import { Card, Button } from "./ui";

export default function RequirePerm({ action, children }) {
  const { can, role } = useAuth();
  const navigate = useNavigate();

  if (can(action)) return children;

  return (
    <div className="max-w-xl mx-auto animate-fadeIn">
      <Card className="p-10 text-center">
        <div className="mx-auto w-16 h-16 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mb-5">
          <Lock size={28} />
        </div>
        <h1 className="text-xl font-extrabold text-slate-900">Access Restricted</h1>
        <p className="text-slate-500 mt-2">
          Your role
          {role && (
            <span className="font-semibold text-slate-700"> ({role})</span>
          )}{" "}
          does not have permission to view this section.
        </p>
        <div className="mt-6 flex justify-center">
          <Button variant="secondary" onClick={() => navigate("/")}>
            <ArrowLeft size={16} /> Back to Dashboard
          </Button>
        </div>
      </Card>
    </div>
  );
}
