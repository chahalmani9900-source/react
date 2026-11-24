import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { Provider as ReduxProvider } from "react-redux";
import App from "./App.jsx";
import { AppProvider } from "./context/contextApi.jsx";
import { store } from "./store/store.js";
const root = createRoot(document.getElementById("root"));

root.render(
  <BrowserRouter>
    <ReduxProvider store={store}>
      <AppProvider>
        <App />
      </AppProvider>
    </ReduxProvider>
  </BrowserRouter>
);
