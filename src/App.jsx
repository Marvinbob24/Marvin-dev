import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

import "./App.css";

const App = () => {
  return (
    <div className="app">
      <Header />

      <Routes>
        {/* Main page */}
        <Route
          path="/"
          element={
            <main>
              <section id="hero"><Hero /></section>
              <section id="about"><About /></section>
              <section id="projects"><Projects /></section>
              <section id="contact"><Contact /></section>
              <h1 style={{ textAlign: "center" }}>Welcome to my Portfolio 🚀</h1>
            </main>
          }
        />
      </Routes>

      <Footer />
    </div>
  );
};

export default App;
