import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: [],
};

export const habitsSlice = createSlice({
  name: "habits",
  initialState,
  reducers: {
    addHabits: (state) => {},
    removeHabits: (state) => {},
    incrementByAmount: (state, action) => {},
  },
});

export const { addHabits, removeHabits } = habitsSlice.actions;

export default habitsSlice.reducer;
