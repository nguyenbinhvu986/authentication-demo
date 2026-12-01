"use client";

import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { store } from "./Store";
import { setUser } from "./AuthSlice";
import { fetchMe } from "./API";
import { clearAuth, loadAuth } from "./authStorage";
import { roleMap } from "../types/User";

function AuthBootstrap({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = loadAuth();
    if (!stored) {
      setReady(true);
      return;
    }
    fetchMe()
      .then(({ role }) => {
        const mappedRole = roleMap[role as keyof typeof roleMap] ?? "INTERVIEWER";
        // Đọc lại storage vì token có thể vừa được refresh
        store.dispatch(setUser({ ...(loadAuth() ?? stored), role: mappedRole }));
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

  return <>{children}</>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthBootstrap>{children}</AuthBootstrap>
    </Provider>
  );
}
