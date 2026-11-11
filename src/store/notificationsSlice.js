import { createSlice } from "@reduxjs/toolkit";

const notificationsSlice = createSlice({
  name: "notifications",
  initialState: [],
  reducers: {
    toastAdded(state, action) {
      state.push(action.payload);
    },
    toastRemoved(state, action) {
      return state.filter((toast) => toast.id !== action.payload);
    },
  },
});

export const { toastAdded, toastRemoved } = notificationsSlice.actions;
export default notificationsSlice.reducer;
