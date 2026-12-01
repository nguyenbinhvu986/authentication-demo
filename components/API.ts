import axios from "axios";
import { DummyUser } from "../types/User";
import { loadAuth, updateTokens } from "./authStorage";

const BASE_URL = "https://dummyjson.com";

export const api = axios.create({ baseURL: BASE_URL });

const isAuthEndpoint = (url = "") =>
  url === "/auth/login" || url === "/auth/refresh";

// Gắn token mới nhất trong storage nếu request chưa tự truyền token
api.interceptors.request.use((config) => {
  const accessToken = loadAuth()?.accessToken;
  if (accessToken && !isAuthEndpoint(config.url) && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// Các request cùng nhận 401 dùng chung một lần refresh
let refreshPromise: Promise<string> | null = null;

async function refreshAccessToken(): Promise<string> {
  const { data } = await api.post("/auth/refresh", {
    refreshToken: loadAuth()?.refreshToken,
    expiresInMins: 1,
  });
  updateTokens(data.accessToken, data.refreshToken);
  return data.accessToken;
}

api.interceptors.response.use(undefined, async (error) => {
  const original = error.config;
  if (
    error.response?.status !== 401 ||
    !original ||
    original._retried ||
    isAuthEndpoint(original.url) ||
    !loadAuth()
  ) {
    throw error;
  }
  original._retried = true;
  refreshPromise ??= refreshAccessToken().finally(() => {
    refreshPromise = null;
  });
  original.headers.Authorization = `Bearer ${await refreshPromise}`;
  return api(original);
});

export async function login(username: string, password: string) {
  const { data } = await api.post("/auth/login", {
    username,
    password,
    expiresInMins: 1,
  });
  return data;
}

// accessToken chỉ cần khi đăng nhập, lúc phiên chưa được lưu vào storage
export async function fetchMe(accessToken?: string) {
  const { data } = await api.get("/auth/me", {
    headers: {
      ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
      "Cache-Control": "no-cache",
      Pragma: "no-cache",
    },
    params: { _: Date.now() },
  });
  return data;
}

export async function fetchUsers(): Promise<DummyUser[]> {
  const { data } = await api.get("/users?limit=0", {
    headers: {
      "Cache-Control": "no-cache",
      Pragma: "no-cache",
    },
    params: { _: Date.now() },
  });
  return data.users;
}
