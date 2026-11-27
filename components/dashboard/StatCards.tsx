import { Candidate, DummyUser, roleMap } from "../../types/User";

export function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg bg-white p-4 shadow">
      <p className="text-xs text-gray-400">{label}</p>
      <p className="mt-1 text-2xl font-bold text-gray-800">{value}</p>
    </div>
  );
}

export function AdminStats({ users, total }: { users: DummyUser[]; total: number }) {
  const roleCounts = { ADMIN: 0, HR: 0, INTERVIEWER: 0 };
  users.forEach((u) => {
    roleCounts[roleMap[u.role]] += 1;
  });
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard label="Tổng ứng viên" value={total} />
      <StatCard label="Số người dùng ADMIN" value={roleCounts.ADMIN} />
      <StatCard label="Số người dùng HR" value={roleCounts.HR} />
      <StatCard label="Số người dùng INTERVIEWER" value={roleCounts.INTERVIEWER} />
    </div>
  );
}

export function HrStats({ candidates }: { candidates: Candidate[] }) {
  const moi = candidates.filter((c) => c.status === "Mới").length;
  const dangXuLy = candidates.filter((c) => c.status === "Đang xử lý").length;
  const daTuyen = candidates.filter((c) => c.status === "Đã tuyển").length;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard label="Tổng ứng viên" value={candidates.length} />
      <StatCard label="Mới" value={moi} />
      <StatCard label="Đang xử lý" value={dangXuLy} />
      <StatCard label="Đã tuyển" value={daTuyen} />
    </div>
  );
}

export function InterviewerStats({
  candidates,
  userId,
}: {
  candidates: Candidate[];
  userId: number;
}) {
  const assigned = candidates.filter((c) => c.assignedInterviewerId === userId % 5);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <StatCard label="Ứng viên được giao phỏng vấn" value={assigned.length} />
      <StatCard label="Đã có ghi chú" value={0} />
    </div>
  );
}
