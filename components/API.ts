import axios from "axios";
import { DummyUser } from "../types/User";
import { expireSession, loadAuth, updateTokens } from "./authStorage";

const BASE_URL = "https://dummyjson.com";

export const api = axios.create({ baseURL: BASE_URL });

const isAuthEndpoint = (url = "") =>
  url === "/auth/login" || url === "/auth/refresh";

api.interceptors.request.use((config) => {
  const accessToken = loadAuth()?.accessToken;
  if (
    accessToken &&
    !isAuthEndpoint(config.url) &&
    !config.headers.Authorization
  ) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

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

  // Token trong storage đã được request khác làm mới: chỉ cần dùng lại, không refresh thêm
  const current = loadAuth()?.accessToken;
  if (current && original.headers.Authorization !== `Bearer ${current}`) {
    original.headers.Authorization = `Bearer ${current}`;
    return api(original);
  }

  refreshPromise ??= refreshAccessToken()
    .catch((refreshError) => {
      // Chỉ hủy phiên khi server từ chối refresh token (4xx), không phải lỗi mạng/5xx
      const status = refreshError.response?.status;
      if (status >= 400 && status < 500) expireSession();
      throw refreshError;
    })
    .finally(() => {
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
