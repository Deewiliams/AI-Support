import React from "react";
import ReactDOM from "react-dom/client";

import { MantineProvider } from "@mantine/core";
// import { Notifications } from "@mantine/notifications";

import App from "./App";

import "@mantine/core/styles.css";
// import "@mantine/notifications/styles.css";

import { AuthProvider } from "./context/AuthContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <MantineProvider
      theme={{
        primaryColor: "blue",
      }}
    >
      {/* <Notifications /> */}

      <AuthProvider>
        <App />
      </AuthProvider>
    </MantineProvider>
  </React.StrictMode>,
);
