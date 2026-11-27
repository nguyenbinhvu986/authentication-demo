import { Candidate } from "../../types/User";

interface CandidateDetailModalProps {
  candidate: Candidate;
  canManage: boolean;
  onClose: () => void;
}

export default function CandidateDetailModal({
  candidate,
  canManage,
  onClose,
}: CandidateDetailModalProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/30 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        <div className="flex items-center gap-3">
          <img
            src={candidate.image}
            alt={candidate.name}
            className="h-12 w-12 rounded-full object-cover"
          />
          <div>
            <p className="font-bold text-gray-800">{candidate.name}</p>
            <p className="text-sm text-gray-400">{candidate.position}</p>
          </div>
        </div>

        <div className="mt-4 space-y-2 text-sm text-gray-600">
          <p>
            <span className="font-medium">Kỹ năng:</span> {candidate.skills.join(", ")}
          </p>
          {canManage ? (
            <>
              <p>
                <span className="font-medium">Email:</span> {candidate.email}
              </p>
              <p>
                <span className="font-medium">SĐT:</span> {candidate.phone}
              </p>
              <p>
                <span className="font-medium">Địa chỉ:</span> {candidate.address}
              </p>
              <p>
                <span className="font-medium">Mức lương kỳ vọng:</span>{" "}
                {candidate.expectedSalary.toLocaleString()} đ
              </p>
              <p>
                <span className="font-medium">Trạng thái:</span> {candidate.status}
              </p>
            </>
          ) : (
            <p className="text-gray-400">Thông tin liên hệ bị ẩn với vai trò Interviewer.</p>
          )}
        </div>

        <div className="mt-6 flex justify-end gap-2">
          {!canManage && (
            <button className="rounded bg-amber-100 px-3 py-1.5 text-xs font-medium text-amber-700 hover:bg-amber-200">
              Ghi chú phỏng vấn
            </button>
          )}
          <button
            onClick={onClose}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
}
