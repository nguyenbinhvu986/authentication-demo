"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../components/Store";
import { login, fetchMe } from "../../components/API";
import { setUser } from "../../components/AuthSlice";
import { saveAuth } from "../../components/authStorage";
import { roleMap } from "../../types/User";

const demoAccounts = [
  { label: "Admin", username: "emilys", password: "emilyspass" },
  { label: "HR", username: "oliviaw", password: "oliviawpass" },
  { label: "Interviewer", username: "averyp", password: "averyppass" },
];

// Trang cần quay lại sau khi đăng nhập; chỉ nhận đường dẫn nội bộ để tránh chuyển sang site khác
function getRedirectTarget() {
  const target = new URLSearchParams(window.location.search).get("redirect");
  const isInternal =
    !!target && target.startsWith("/") && !target.startsWith("//");
  return isInternal && !target.startsWith("/login") ? target : "/dashboard";
}

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const router = useRouter();
  const sessionExpired = useSelector(
    (state: RootState) => state.auth.sessionExpired,
  );
  const user = useSelector((state: RootState) => state.auth.user);

  // Đã đăng nhập (kể cả vừa đăng nhập xong) thì rời khỏi trang login
  useEffect(() => {
    if (user) router.replace(getRedirectTarget());
  }, [user, router]);

  async function handleLogin(u: string, p: string) {
    setLoading(true);
    setError("");
    try {
      const data = await login(u, p);
      const me = await fetchMe(data.accessToken);
      const mappedRole =
        roleMap[me.role as keyof typeof roleMap] ?? "INTERVIEWER";
      const authUser = {
        id: data.id,
        username: data.username,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        image: data.image,
        role: mappedRole,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
      };
      dispatch(setUser(authUser));
      saveAuth(authUser, rememberMe);
    } catch {
      setError("Sai tai khoan hoac mat khau");
    } finally {
      setLoading(false);
    }
  }

  if (user) return null;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-sm rounded-xl bg-white p-8 shadow-md">
        <h1 className="mb-6 text-center text-2xl font-bold text-gray-800">
          Dang nhap
        </h1>

        <div className="mb-6 grid grid-cols-3 gap-2">
          {demoAccounts.map((account) => (
            <button
              key={account.username}
              type="button"
              onClick={() => handleLogin(account.username, account.password)}
              disabled={loading}
              className="rounded-md border border-blue-200 bg-blue-50 px-2 py-2 text-xs font-medium text-blue-700 transition hover:bg-blue-100 disabled:opacity-50"
            >
              {account.label}
            </button>
          ))}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleLogin(username, password);
          }}
          className="space-y-4"
        >
          <input
            placeholder="Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
          />
          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
          />
          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            Ghi nhớ đăng nhập
          </label>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-blue-600 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Dang dang nhap..." : "Dang nhap"}
          </button>
        </form>

        {sessionExpired && !error && (
          <p className="mt-4 text-center text-sm text-amber-600">
            Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại
          </p>
        )}

        {error && (
          <p className="mt-4 text-center text-sm text-red-600">{error}</p>
        )}
      </div>
    </div>
  );
}
