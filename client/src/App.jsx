import React from "react";
import Register from "./pages/Register";
import Login from "./pages/Login";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AuthRoute from "./routes/AuthRoute";
import Layout from "./layouts/layout";
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<AuthRoute allowedRoles={["user"]} />}>
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>
      </Route>

      <Route element={<AuthRoute allowedRoles={["admin"]} />}>
        <Route element={<Layout />}>
          <Route path="/adminDashboard" element={<AdminDashboard />} />
        </Route>
      </Route>

      <Route path="/unauthorized" element={<h2>403 Unauthorized</h2>} />
    </Routes>
  );
};

export default App;
