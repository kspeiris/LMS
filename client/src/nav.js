import {
  LayoutDashboard,
  BookOpen,
  ClipboardList,
  HelpCircle,
  BarChart3,
  Users,
  Building2,
  ShieldCheck,
  Award,
  FileText,
} from "lucide-react";

export const NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, perm: null },
  { to: "/courses", label: "Courses", icon: BookOpen, perm: null },
  { to: "/enrollments", label: "Enrollments", icon: ClipboardList, perm: null },
  { to: "/quizzes", label: "Quizzes", icon: HelpCircle, perm: null },
  { to: "/reports", label: "Reports", icon: BarChart3, perm: "report:view" },
  { to: "/users", label: "Users", icon: Users, perm: "user:manage" },
  { to: "/org", label: "Organization", icon: Building2, perm: "org:manage" },
  { to: "/compliance", label: "Compliance", icon: ShieldCheck, perm: "compliance:manage" },
  { to: "/badges", label: "Badges", icon: Award, perm: null },
  { to: "/certificates", label: "Certificates", icon: FileText, perm: null },
];
