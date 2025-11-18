import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  direction: "ltr", // default
};

export const directionSlice = createSlice({
  name: "direction",
  initialState,
  reducers: {
    toggleDirection: (state) => {
      state.direction = state.direction === "ltr" ? "rtl" : "ltr";
    },
    setDirection: (state, action) => {
      state.direction = action.payload; // "ltr" or "rtl"
    },
  },
});

export const { toggleDirection, setDirection } = directionSlice.actions;

export default directionSlice.reducer;
