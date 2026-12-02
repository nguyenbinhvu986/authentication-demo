"use client";

import { useEffect, useState } from "react";
import { useAuth } from "../../components/useAuth";
import { fetchUsers } from "../../components/API";
import Navbar from "../../components/Navbar";
import {
  AdminStats,
  HrStats,
  InterviewerStats,
} from "../../components/dashboard/StatCards";
import { DummyUser, toCandidate } from "../../types/User";

export default function DashboardPage() {
  const { user } = useAuth();
  const [users, setUsers] = useState<DummyUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    fetchUsers()
      .then(setUsers)
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) return null;
  if (loading)
    return (
      <div className="flex min-h-screen items-center justify-center text-gray-500">
        Đang tải...
      </div>
    );

  const candidates = users.map(toCandidate);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Navbar />
      <h1 className="mb-4 text-xl font-bold text-gray-800">Dashboard</h1>
      {user.role === "ADMIN" && (
        <AdminStats users={users} total={candidates.length} />
      )}
      {user.role === "HR" && <HrStats candidates={candidates} />}
      {user.role === "INTERVIEWER" && (
        <InterviewerStats candidates={candidates} userId={user.id} />
      )}
    </div>
  );
}
