import React from "react";

import { trustedCompanies } from "../data";

export default function TrustedCompanies() {
  return (
    <>
      <h2 style={{ marginTop: "40px" }}>Trusted by</h2>
      <div className="trusted-box">
        {trustedCompanies.map(c => (
          <div key={c.id} className="company">{c.name}</div>
        ))}
      </div>
    </>
  );
}
