import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "@/state/store.js";
import { RouterProvider } from "react-router";
import { StrictMode } from "react";
import router from "./router.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
);
