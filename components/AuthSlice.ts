import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AuthUser } from "../types/User";

interface AuthState {
  user: AuthUser | null;
  // true khi bị đưa về /login vì refresh token hết hạn, để trang login hiện thông báo
  sessionExpired: boolean;
}

const initialState: AuthState = { user: null, sessionExpired: false };
// Lưu ý: Khi đăng nhập, user sẽ được lưu vào state, nhưng khi refresh lại trang thì state sẽ bị reset về initialState. Vì vậy cần lưu user vào localStorage hoặc sessionStorage để giữ trạng thái đăng nhập khi refresh trang.
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
      state.sessionExpired = false;
    },
    logout(state) {
      state.user = null;
    },
    sessionExpired(state) {
      state.user = null;
      state.sessionExpired = true;
    },
  },
});

export const { setUser, logout, sessionExpired } = authSlice.actions;
export default authSlice.reducer;
