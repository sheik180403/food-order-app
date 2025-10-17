import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  email: "",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    changeEmail: (state, action) => {
      state.email = action.payload;
    },
  },
});

export const authAction = authSlice.actions;
export default authSlice.reducer;
