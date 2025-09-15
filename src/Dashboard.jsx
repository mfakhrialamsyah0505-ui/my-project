import React from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/"); 
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Selamat Datang di Dashboard 🎉</h1>
      <p>Kamu berhasil login sebagai <b>admin</b></p>

      <button
        onClick={() => navigate("/data")}
        style={{
          marginTop: "20px",
          padding: "6px 12px",   
          backgroundColor: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "4px",
          fontSize: "14px",
          cursor: "pointer",
          width: "auto", 
        }}
      >
        Halaman Data
      </button>

      <button
        onClick={handleLogout}
        style={{
          marginTop: "20px",
          padding: "6px 12px",   
          backgroundColor: "#ff0000ff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          fontSize: "14px",
          cursor: "pointer",
          width: "auto", 
        }}
      >
        Logout
      </button>
    </div>
  );
}
