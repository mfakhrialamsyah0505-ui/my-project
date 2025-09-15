import React from "react";
import { useNavigate } from "react-router-dom";

export default function Data() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>📊 Halaman Data</h1>
      <p>Ini adalah halaman data, kamu bisa isi tabel atau informasi di sini.</p>
      <button
        onClick={() => navigate("/dashboard")}
        style={{
           marginTop: "20px",
          padding: "6px 12px",   
          backgroundColor: "#16cf38ff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          fontSize: "14px",
          cursor: "pointer",
          width: "auto", 
        }}
      >
        Kembali ke Dashboard
      </button>
    </div>
  );
}