import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import CourseList from "./components/CourseList";
import TrustedCompanies from "./components/TrustedCompanies";

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <div className="container">
        <CourseList />
        <TrustedCompanies />
      </div>
    </>
  );
}
