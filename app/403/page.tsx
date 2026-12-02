"use client";

import { useRouter } from "next/navigation";

export default function ForbiddenPage() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 text-center">
      <p className="text-7xl font-extrabold text-red-500">403</p>
      <h1 className="mt-4 text-2xl font-bold text-gray-800">
        Không có quyền truy cập
      </h1>
      <p className="mt-2 max-w-md text-sm text-gray-500">
        Tài khoản của bạn không có quyền truy cập trang này. Vui lòng liên hệ
        quản trị viên nếu bạn cho rằng đây là nhầm lẫn.
      </p>
      <button
        onClick={() => router.push("/dashboard")}
        className="mt-6 rounded-md bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
      >
        Quay về trang chủ
      </button>
    </div>
  );
}
