// frontend/src/store/userSlice.js
import { configureStore, createSlice } from "@reduxjs/toolkit";

const savedUser = localStorage.getItem("a3i_user");
const savedToken = localStorage.getItem("a3i_token");

const userSlice = createSlice({
  name: "user",
  initialState: {
    user: savedUser ? JSON.parse(savedUser) : null,
    token: savedToken || null
  },
  reducers: {
    setUser(state, action) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      localStorage.setItem("a3i_user", JSON.stringify(action.payload.user));
      localStorage.setItem("a3i_token", action.payload.token);
    },
    updateUser(state, action) {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem("a3i_user", JSON.stringify(state.user));
    },
    logout(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem("a3i_user");
      localStorage.removeItem("a3i_token");
    }
  }
});

export const { setUser, updateUser, logout } = userSlice.actions;

export const store = configureStore({
  reducer: {
    user: userSlice.reducer
  }
});
