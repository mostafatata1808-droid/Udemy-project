import React from "react";

export default function Header() {
  return (
    <header className="header">
      <div className="container inner">
        <div className="logo">
          <div style={{
            width: "40px",
            height: "40px",
            background: "black",
            color: "white",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: "6px"
          }}>
            U
          </div>
          UdemyClone
        </div>
      </div>
    </header>
  );
}
