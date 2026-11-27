import { configureStore } from "@reduxjs/toolkit";

import themeReducer from "./theme/themeSlice";
import modalReducer from "./modal/modalSlice";
import sidebarReducer from "./sidebar/sidebarSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    modal: modalReducer,
    sidebar: sidebarReducer,
  },
});
