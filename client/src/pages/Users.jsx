import { useEffect, useState } from "react";
import {
  Search,
  Filter,
  MoreVertical,
  UserPlus,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  Loader2,
  Users as UsersIcon,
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
  StatCard,
  Avatar,
  Input,
  Select,
  EmptyState,
} from "../components/ui";
import { getUsers } from "../api.js";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const { can } = useAuth();
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const data = await getUsers();
        const safeData = Array.isArray(data) ? data : [];
        setUsers(safeData);
        setFilteredUsers(safeData);
      } catch (error) {
        console.error("Failed to fetch users:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  useEffect(() => {
    const safeUsers = Array.isArray(users) ? users : [];
    let results = safeUsers;

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      results = results.filter(
        (user) =>
          (user.name || "").toLowerCase().includes(term) ||
          (user.email || "").toLowerCase().includes(term)
      );
    }
    if (roleFilter !== "all") {
      results = results.filter((user) => user.role === roleFilter);
    }
    if (statusFilter !== "all") {
      results = results.filter((user) => user.status === statusFilter);
    }
    setFilteredUsers(results);
  }, [searchTerm, roleFilter, statusFilter, users]);

  const safeUsers = Array.isArray(users) ? users : [];
  const roles = Array.from(
    new Set(safeUsers.map((user) => user.role).filter(Boolean))
  );
  const statuses = Array.from(
    new Set(safeUsers.map((user) => user.status).filter(Boolean))
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Administration"
        icon={<UsersIcon size={22} />}
        title="User Management"
        description="Manage employee access, roles, and permissions."
        actions={
          can("user:manage") && (
            <Button variant="gradient">
              <UserPlus size={16} /> Invite User
            </Button>
          )
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          label="Total Users"
          value={users.length}
          accent="brand"
          icon={<UsersIcon size={24} />}
        />
        <StatCard
          label="Active Users"
          value={users.filter((u) => u.status === "active").length}
          accent="emerald"
          icon={<CheckCircle2 size={24} />}
        />
        <StatCard
          label="Inactive Users"
          value={users.filter((u) => u.status === "inactive").length}
          accent="amber"
          icon={<XCircle size={24} />}
        />
        <StatCard
          label="Roles"
          value={roles.length}
          accent="sky"
          icon={<Filter size={24} />}
        />
      </div>

      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            leftIcon={<Search size={18} />}
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="all">All Roles</option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </Select>
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </Select>
        </div>
      </Card>

      <Card className="p-0 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="animate-spin text-brand-600" size={36} />
          </div>
        ) : filteredUsers.length === 0 ? (
          <EmptyState
            icon={<Search size={30} />}
            title="No users found"
            description="Try adjusting your search or filters."
          />
        ) : (
          <Table>
            <THead>
              <tr>
                <Th>User</Th>
                <Th>Role</Th>
                <Th>Status</Th>
                <Th>Last Active</Th>
                <Th className="text-right">Actions</Th>
              </tr>
            </THead>
            <TBody>
              {filteredUsers.map((user) => (
                <tr
                  key={user._id || user.id}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                  <Td>
                    <div className="flex items-center gap-3">
                      <Avatar name={user.name} />
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-900 truncate">
                          {user.name}
                        </div>
                        <div className="text-xs text-slate-400 truncate">
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </Td>
                  <Td>
                    <Badge variant="primary">{user.role}</Badge>
                  </Td>
                  <Td>
                    <Badge
                      variant={user.status === "active" ? "success" : "neutral"}
                      dot
                    >
                      {user.status}
                    </Badge>
                  </Td>
                  <Td className="text-slate-500">
                    {user.lastActive || "Recently"}
                  </Td>
                  <Td className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        className="p-2 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition-colors"
                        aria-label="Edit"
                      >
                        <Edit2 size={15} />
                      </button>
                      <button
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        aria-label="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                      <button
                        className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                        aria-label="More"
                      >
                        <MoreVertical size={15} />
                      </button>
                    </div>
                  </Td>
                </tr>
              ))}
            </TBody>
          </Table>
        )}
      </Card>

      {!loading && filteredUsers.length > 0 && (
        <div className="flex items-center justify-between px-1 text-sm text-slate-500">
          <span>
            Showing <span className="font-semibold text-slate-700">{filteredUsers.length}</span> of{" "}
            <span className="font-semibold text-slate-700">{users.length}</span> users
          </span>
        </div>
      )}
    </div>
  );
}
