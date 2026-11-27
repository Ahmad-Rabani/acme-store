import { createSlice } from "@reduxjs/toolkit";

const sidebarSlice = createSlice({
  name: "sidebar",
  initialState: { isSidebarOpen: false, sidebarType: null },
  reducers: {
    closeSidebar(current) {
      current.isSidebarOpen = false;
      current.sidebarType = null;
    },
    openSidebar(current, action) {
      current.isSidebarOpen = true;
      current.sidebarType = action.payload;
    },
  },
});

export const { closeSidebar, openSidebar } = sidebarSlice.actions;
export default sidebarSlice.reducer;
