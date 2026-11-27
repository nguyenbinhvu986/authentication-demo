"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "./Store";
import { setUser } from "./AuthSlice";
import { AppRole } from "../types/User";

interface UseAuthOptions {
  /** Nếu truyền vào, chỉ các role trong danh sách mới được ở lại trang;
   *  role khác sẽ bị điều hướng sang /403. */
  allowedRoles?: AppRole[];
}

/**
 * Hook dùng chung cho mọi trang cần đăng nhập:
 * - Khôi phục user từ localStorage vào Redux nếu store đang trống.
 * - Điều hướng về /login nếu chưa đăng nhập.
 * - (Tuỳ chọn) chặn route theo role, điều hướng sang /403 nếu không đủ quyền.
 */
export function useAuth(options: UseAuthOptions = {}) {
  const { allowedRoles } = options;
  const dispatch = useDispatch();
  const router = useRouter();
  const user = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    if (user) return;
    const stored = localStorage.getItem("auth");
    if (stored) dispatch(setUser(JSON.parse(stored)));
    else router.push("/login");
  }, [user, dispatch, router]);

  const allowed = !allowedRoles || (!!user && allowedRoles.includes(user.role));

  useEffect(() => {
    if (user && allowedRoles && !allowed) {
      router.replace("/403");
    }
  }, [user, allowedRoles, allowed, router]);

  return { user, allowed };
}
