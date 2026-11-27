import Link from "next/link";

const roles = [
  {
    name: "ADMIN",
    color: "from-purple-500 to-purple-700",
    desc: "Toàn quyền hệ thống: quản lý nhân sự nội bộ, cấu hình và thao tác trên mọi hồ sơ ứng viên.",
  },
  {
    name: "HR",
    color: "from-emerald-500 to-emerald-700",
    desc: "Quản lý tin tuyển dụng, xem và cập nhật trạng thái hồ sơ ứng viên, xem mức lương kỳ vọng.",
  },
  {
    name: "INTERVIEWER",
    color: "from-amber-500 to-amber-700",
    desc: "Xem danh sách ứng viên được phân công và ghi nhận đánh giá sau phỏng vấn.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Header */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold text-white">
            RP
          </div>
          <span className="font-semibold text-slate-800">
            Recruitment Portal
          </span>
        </div>
        <Link
          href="/login"
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
        >
          Đăng nhập
        </Link>
      </header>

      <section className="mx-auto max-w-4xl px-6 pb-20 pt-12 text-center">
        <span className="inline-block rounded-full bg-slate-900/5 px-4 py-1 text-xs font-medium tracking-wide text-slate-600">
          CỔNG QUẢN TRỊ TUYỂN DỤNG NỘI BỘ
        </span>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Quản lý tuyển dụng,{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            đúng người, đúng quyền
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-slate-500 sm:text-lg">
          Một hệ thống duy nhất cho Admin, HR và Interviewer — mỗi vai trò chỉ
          thấy đúng những gì cần thiết, dữ liệu ứng viên luôn được bảo vệ.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            href="/login"
            className="rounded-md bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-700"
          >
            Bắt đầu đăng nhập
          </Link>
        </div>
      </section>

      {/* Roles */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <h2 className="mb-8 text-center text-xl font-semibold text-slate-800">
          Ba vai trò, ba góc nhìn
        </h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {roles.map((r) => (
            <div
              key={r.name}
              className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-100"
            >
              <div className={`h-1.5 w-full bg-gradient-to-r ${r.color}`} />
              <div className="p-6">
                <h3 className="text-sm font-bold tracking-wide text-slate-800">
                  {r.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {r.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
