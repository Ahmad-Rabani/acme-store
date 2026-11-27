import { createSlice } from "@reduxjs/toolkit";

const themeSlice = createSlice({
  name: "theme",
  initialState: { isDark: false },
  reducers: {
    switchTheme(current) {
      current.isDark = !current.isDark;
    },
  },
});

export const { switchTheme } = themeSlice.actions;
export default themeSlice.reducer;
