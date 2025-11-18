import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth-feat/authSlice";
import directionReducer from "../features/customer-feat/directionSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    direction: directionReducer,
  },
});

export default store;
