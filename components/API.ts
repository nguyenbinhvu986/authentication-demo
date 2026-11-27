import axios from "axios";
import { DummyUser } from "../types/User";

const BASE_URL = "https://dummyjson.com";

export const api = axios.create({ baseURL: BASE_URL });

export async function login(username: string, password: string) {
  const { data } = await api.post("/auth/login", {
    username,
    password,
    expiresInMins: 1,
  });
  return data;
}

export async function fetchMe(accessToken: string) {
  const { data } = await api.get("/auth/me", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Cache-Control": "no-cache",
      Pragma: "no-cache",
    },
    params: { _: Date.now() },
  });
  return data;
}

export async function fetchUsers(accessToken: string): Promise<DummyUser[]> {
  const { data } = await api.get("/users?limit=0", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Cache-Control": "no-cache",
      Pragma: "no-cache",
    },
    params: { _: Date.now() },
  });
  return data.users;
}
