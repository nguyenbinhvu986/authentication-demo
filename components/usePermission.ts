"use client";

import { useSelector } from "react-redux";
import { RootState } from "./Store";
import { Permission, rolePermissions } from "../types/User";

// Trả về hàm kiểm tra quyền của người dùng hiện tại
export function usePermission() {
  const role = useSelector((state: RootState) => state.auth.user?.role);
  return (permission: Permission) =>
    !!role && rolePermissions[role].includes(permission);
}
