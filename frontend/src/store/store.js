import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth-feat/authSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

export default store;
