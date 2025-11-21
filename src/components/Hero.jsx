import React from "react";

import { heroData } from "../data";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <h1>{heroData.title}</h1>
        <p>{heroData.subtitle}</p>

        <div className="search-box">
          <input placeholder={heroData.searchPlaceholder} />
          <button>Search</button>
        </div>
      </div>
    </section>
  );
}
