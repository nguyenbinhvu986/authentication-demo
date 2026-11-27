"use client";

import { useEffect, useState } from "react";
import { useAuth } from "../../components/useAuth";
import { fetchUsers } from "../../components/API";
import Navbar from "../../components/Navbar";
import Pagination from "../../components/Pagination";
import CandidateDetailModal from "../../components/candidates/CandidateDetailModal";
import { Candidate, DummyUser, maskEmail, maskPhone, toCandidate } from "../../types/User";

const PAGE_SIZE = 12;

export default function CandidatesPage() {
  const { user } = useAuth();
  const [users, setUsers] = useState<DummyUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Candidate | null>(null);

  useEffect(() => {
    if (!user) return;
    fetchUsers(user.accessToken)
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
  const totalPages = Math.max(1, Math.ceil(candidates.length / PAGE_SIZE));
  const startIndex = (page - 1) * PAGE_SIZE;
  const pageItems = candidates.slice(startIndex, startIndex + PAGE_SIZE);
  const canManage = user.role === "ADMIN" || user.role === "HR";

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Navbar />
      <h1 className="mb-4 text-xl font-bold text-gray-800">Danh sách ứng viên</h1>

      <div className="overflow-hidden rounded-lg bg-white shadow">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="px-4 py-3">STT</th>
              <th className="px-4 py-3">Họ tên</th>
              <th className="px-4 py-3">Vị trí</th>
              <th className="px-4 py-3">Kỹ năng</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">SĐT</th>
              {canManage && <th className="px-4 py-3">Địa chỉ</th>}
              <th className="px-4 py-3">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {pageItems.map((c, i) => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 text-gray-400">{startIndex + i + 1}</td>
                <td className="px-4 py-2 font-medium text-gray-800">
                  <div className="flex items-center gap-2">
                    <img
                      src={c.image}
                      alt={c.name}
                      className="h-7 w-7 rounded-full object-cover"
                    />
                    {c.name}
                  </div>
                </td>
                <td className="px-4 py-2 text-gray-500">{c.position}</td>
                <td className="px-4 py-2 text-gray-500">{c.skills.join(", ")}</td>
                <td className="px-4 py-2 text-gray-500">
                  {canManage ? c.email : maskEmail(c.email)}
                </td>
                <td className="px-4 py-2 text-gray-500">
                  {canManage ? c.phone : maskPhone(c.phone)}
                </td>
                {canManage && <td className="px-4 py-2 text-gray-500">{c.address}</td>}
                <td className="px-4 py-2 space-x-2">
                  <button
                    onClick={() => setSelected(c)}
                    className="rounded bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700 hover:bg-gray-200"
                  >
                    {canManage ? "Xem chi tiết" : "Xem hồ sơ rút gọn"}
                  </button>
                  {canManage && (
                    <>
                      <button className="rounded bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700 hover:bg-blue-200">
                        Đổi trạng thái
                      </button>
                      {user.role === "ADMIN" && (
                        <button className="rounded bg-red-100 px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-200">
                          Xóa
                        </button>
                      )}
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination
        page={page}
        totalPages={totalPages}
        total={candidates.length}
        onChange={setPage}
      />

      {selected && (
        <CandidateDetailModal
          candidate={selected}
          canManage={canManage}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
