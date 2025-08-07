import { configureStore } from "@reduxjs/toolkit";
import habitsReducer from "./slices/habit-slice"

export const store = configureStore({
  reducer: {
    habits: habitsReducer
  },
});
