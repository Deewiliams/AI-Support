import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./clientPage/Login";
import Register from "./clientPage/Register";
import CustomerChat from "./clientPage/CustomerChat";

import ProtectedRoute from "./components/ProtectedRoute";
import Header from "./components/Header";

export default function App() {
  return (
    <>
      <Header />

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
    </>
  );
}
