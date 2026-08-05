import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./clientPage/Login";
import Register from "./clientPage/Register";
import CustomerChat from "./clientPage/CustomerChat";

import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/chat"
          element={
            <ProtectedRoute>
              <CustomerChat />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}
