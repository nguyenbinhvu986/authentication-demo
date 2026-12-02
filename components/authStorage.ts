import { AuthUser } from "../types/User";

const KEY = "auth";

export function saveAuth(user: AuthUser, rememberMe: boolean) {
  const [target, other] = rememberMe
    ? [localStorage, sessionStorage]
    : [sessionStorage, localStorage];
  other.removeItem(KEY);
  target.setItem(KEY, JSON.stringify(user));
}

export function loadAuth(): AuthUser | null {
  const stored = localStorage.getItem(KEY) ?? sessionStorage.getItem(KEY);
  return stored ? JSON.parse(stored) : null;
}

// DummyJSON xoay vòng token: lưu cả cặp mới vào đúng nơi đang giữ phiên
export function updateTokens(accessToken: string, refreshToken: string) {
  const user = loadAuth();
  if (!user) return;
  saveAuth(
    { ...user, accessToken, refreshToken },
    localStorage.getItem(KEY) !== null,
  );
}

export function clearAuth() {
  localStorage.removeItem(KEY);
  sessionStorage.removeItem(KEY);
}

export const AUTH_KEY = KEY;
export const SESSION_EXPIRED_EVENT = "auth:session-expired";

// Refresh token hết hạn/không hợp lệ: xóa phiên và báo cho app đưa về /login
export function expireSession() {
  clearAuth();
  window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
}
