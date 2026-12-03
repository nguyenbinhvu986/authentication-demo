"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { api, fetchMe } from "./API";
import { RootState } from "./Store";
import { loadAuth, updateTokens } from "./authStorage";

const INVALID_ACCESS_TOKEN = "expired_invalid_token";
const INVALID_REFRESH_TOKEN = "invalid_refresh_token";

// Số giây còn lại của accessToken, đọc từ trường exp trong JWT; null nếu token hỏng hoặc không có
function secondsLeft(token: string | undefined): number | null {
  if (!token) return null;
  try {
    const payload = JSON.parse(
      atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")),
    );
    return Math.max(0, Math.round(payload.exp - Date.now() / 1000));
  } catch {
    return null;
  }
}

const PARALLEL_ENDPOINTS = ["/auth/me", "/users?limit=10", "/todos?limit=5"];

export default function AuthDebugPanel() {
  const user = useSelector((state: RootState) => state.auth.user);
  const [seconds, setSeconds] = useState<number | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const tick = () => setSeconds(secondsLeft(loadAuth()?.accessToken));
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);

  if (!user) return null;

  const addLogs = (lines: string[]) =>
    setLogs((prev) => [...lines, ...prev].slice(0, 8));

  // Làm hỏng accessToken trong storage: request kế tiếp sẽ nhận 401
  function expireAccessToken() {
    const stored = loadAuth();
    if (!stored) return;
    updateTokens(INVALID_ACCESS_TOKEN, stored.refreshToken);
    setSeconds(secondsLeft(INVALID_ACCESS_TOKEN));
    addLogs(["Đã làm hỏng accessToken, request tiếp theo sẽ nhận 401"]);
  }

  // Gọi song song 3 API: nếu token đang hỏng, Network chỉ nên có đúng 1 request POST /auth/refresh
  async function callThreeApis() {
    setBusy(true);
    const results = await Promise.allSettled(
      PARALLEL_ENDPOINTS.map((path) =>
        api.get(path, { params: { _: Date.now() } }),
      ),
    );
    addLogs(
      results.map((result, index) => {
        const path = PARALLEL_ENDPOINTS[index];
        if (result.status === "fulfilled")
          return `GET ${path} → ${result.value.status} OK`;
        const reason = result.reason;
        return `GET ${path} → lỗi ${reason?.response?.status ?? reason?.message}`;
      }),
    );
    setBusy(false);
  }

  // Làm hỏng cả hai token rồi gọi API để kích hoạt luồng refresh thất bại
  async function breakRefreshToken() {
    setBusy(true);
    updateTokens(INVALID_ACCESS_TOKEN, INVALID_REFRESH_TOKEN);
    addLogs([
      "Đã làm hỏng refreshToken, đang gọi /auth/me để kích hoạt refresh",
    ]);
    try {
      await fetchMe();
      addLogs(["/auth/me vẫn thành công (không như mong đợi)"]);
    } catch {
      addLogs(["Refresh thất bại: phiên bị hủy, chuyển về /login"]);
    }
    setBusy(false);
  }

  const expired = seconds === 0;
  const broken = seconds === null;

  return (
    <div className="fixed bottom-4 left-4 z-50 w-72 rounded-lg border border-slate-300 bg-white p-3 text-xs shadow-lg">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-semibold text-slate-800">Auth Debug Panel</span>
        <span
          className={`rounded-full px-2 py-0.5 font-mono font-semibold ${
            broken || expired
              ? "bg-red-100 text-red-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {broken ? "token hỏng" : `${seconds}s`}
        </span>
      </div>
      <p className="mb-2 text-slate-500">
        accessToken còn lại (đếm ngược từ 60 giây)
      </p>

      <div className="flex flex-col gap-1.5">
        <button
          type="button"
          onClick={expireAccessToken}
          disabled={busy}
          className="rounded border border-slate-300 px-2 py-1.5 text-left font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50"
        >
          Giả lập hết hạn Access Token
        </button>
        <button
          type="button"
          onClick={callThreeApis}
          disabled={busy}
          className="rounded border border-slate-300 px-2 py-1.5 text-left font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50"
        >
          Gọi 3 API song song
        </button>
        <button
          type="button"
          onClick={breakRefreshToken}
          disabled={busy}
          className="rounded border border-red-200 px-2 py-1.5 text-left font-medium text-red-700 hover:bg-red-50 disabled:opacity-50"
        >
          Giả lập hỏng Refresh Token
        </button>
      </div>

      {logs.length > 0 && (
        <ul className="mt-2 max-h-32 space-y-0.5 overflow-auto border-t border-slate-200 pt-2 font-mono text-[11px] text-slate-600">
          {logs.map((line, index) => (
            <li key={index}>{line}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
