"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "./Store";
import { logout } from "./AuthSlice";
import { clearAuth } from "./authStorage";
import { AppRole } from "../types/User";

interface NavItem {
  href: string;
  label: string;
  roles: AppRole[];
}

const navItems: NavItem[] = [
  { href: "/", label: "Trang chủ", roles: ["ADMIN", "HR", "INTERVIEWER"] },
  {
    href: "/dashboard",
    label: "Dashboard",
    roles: ["ADMIN", "HR", "INTERVIEWER"],
  },
  {
    href: "/candidates",
    label: "Ứng viên",
    roles: ["ADMIN", "HR", "INTERVIEWER"],
  },
  { href: "/users-management", label: "Quản lý người dùng", roles: ["ADMIN"] },
];

const roleBadge: Record<string, string> = {
  ADMIN: "bg-purple-100 text-purple-700",
  HR: "bg-green-100 text-green-700",
  INTERVIEWER: "bg-amber-100 text-amber-700",
};

export default function Navbar() {
  const user = useSelector((state: RootState) => state.auth.user);
  const pathname = usePathname();
  const dispatch = useDispatch();

  // Xóa storage trước: các tab khác nhận sự kiện "storage" và tự đăng xuất theo
  function handleLogout() {
    clearAuth();
    dispatch(logout());
  }

  if (!user) return null;

  const visibleItems = navItems.filter((item) =>
    item.roles.includes(user.role),
  );

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4">
      <nav className="flex gap-2">
        {visibleItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                active
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-3">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${roleBadge[user.role]}`}
        >
          {user.firstName} · {user.role}
        </span>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
        >
          Đăng xuất
        </button>
      </div>
    </div>
  );
}
