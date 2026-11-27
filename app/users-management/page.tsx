"use client";

import { useEffect, useState } from "react";
import { useAuth } from "../../components/useAuth";
import { fetchUsers } from "../../components/API";
import Navbar from "../../components/Navbar";
import { DummyUser, roleMap } from "../../types/User";

const roleBadge: Record<string, string> = {
  ADMIN: "bg-purple-100 text-purple-700",
  HR: "bg-green-100 text-green-700",
  INTERVIEWER: "bg-amber-100 text-amber-700",
};

export default function UsersManagementPage() {
  const { user, allowed } = useAuth({ allowedRoles: ["ADMIN"] });
  const [users, setUsers] = useState<DummyUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !allowed) return;
    fetchUsers(user.accessToken)
      .then(setUsers)
      .finally(() => setLoading(false));
  }, [user, allowed]);

  if (!user || !allowed) return null;
  if (loading)
    return (
      <div className="flex min-h-screen items-center justify-center text-gray-500">
        Đang tải...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Navbar />
      <h1 className="mb-4 text-xl font-bold text-gray-800">
        Quản lý người dùng
      </h1>
      <div className="overflow-x-auto rounded-lg bg-white shadow">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-gray-100 bg-gray-50 text-xs uppercase text-gray-400">
            <tr>
              <th className="px-4 py-3">STT</th>
              <th className="px-4 py-3">Họ tên</th>
              <th className="px-4 py-3">Username</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Vai trò</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, idx) => (
              <tr key={u.id} className="border-b border-gray-50 last:border-0">
                <td className="px-4 py-3 text-gray-400">{idx + 1}</td>
                <td className="px-4 py-3 font-medium text-gray-800">
                  {u.firstName} {u.lastName}
                </td>
                <td className="px-4 py-3 text-gray-500">{u.username}</td>
                <td className="px-4 py-3 text-gray-500">{u.email}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      roleBadge[roleMap[u.role]]
                    }`}
                  >
                    {roleMap[u.role]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
