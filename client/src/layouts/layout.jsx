import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar"; // Adjust path based on your folder structure
import Navbar from "../components/Navbar"; // Adjust path based on your folder structure
import useAuth from "../hooks/useAuth";

const Layout = () => {
  const { user } = useAuth();
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar />

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Navbar />

        <main style={{ padding: "20px", flex: 1 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
