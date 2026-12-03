"use client";

import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { store } from "./Store";
import { logout, sessionExpired, setUser } from "./AuthSlice";
import { fetchMe } from "./API";
import AuthDebugPanel from "./AuthDebugPanel";
import {
  AUTH_KEY,
  SESSION_EXPIRED_EVENT,
  clearAuth,
  loadAuth,
} from "./authStorage";
import { roleMap } from "../types/User";

function AuthBootstrap({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  // Đăng ký trước effect khởi tạo bên dưới để bắt cả trường hợp refresh lỗi lúc tải app
  useEffect(() => {
    const onExpired = () => store.dispatch(sessionExpired());
    // Tab khác đăng xuất hoặc xóa phiên trong localStorage -> tab này cũng đăng xuất
    const onStorage = (event: StorageEvent) => {
      if (
        event.storageArea === localStorage &&
        (event.key === AUTH_KEY || event.key === null) &&
        !event.newValue &&
        // phiên không tick ghi nhớ nằm riêng trong sessionStorage của tab này, không bị ảnh hưởng
        !sessionStorage.getItem(AUTH_KEY)
      ) {
        store.dispatch(logout());
      }
    };
    window.addEventListener(SESSION_EXPIRED_EVENT, onExpired);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(SESSION_EXPIRED_EVENT, onExpired);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    const stored = loadAuth();
    if (!stored) {
      setReady(true);
      return;
    }
    fetchMe()
      .then(({ role }) => {
        const mappedRole =
          roleMap[role as keyof typeof roleMap] ?? "INTERVIEWER";
        // Đọc lại storage vì token có thể vừa được refresh
        store.dispatch(
          setUser({ ...(loadAuth() ?? stored), role: mappedRole }),
        );
      })
      .catch(clearAuth)
      .finally(() => setReady(true));
  }, []);

  if (!ready)
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 text-gray-500">
        Đang tải...
      </div>
    );

  return (
    <>
      {children}
      <AuthDebugPanel />
    </>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthBootstrap>{children}</AuthBootstrap>
    </Provider>
  );
}
