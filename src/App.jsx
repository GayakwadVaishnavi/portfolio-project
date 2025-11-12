import React from "react";
import "./App.css";

// Components
import Navbar from "./components/Navbar";
import Home from "./Pages/home/Home";
import Footer from "./components/Footer";
function App() {
  return (
    <div className="min-h-screen  flex flex-col bg-gray-50 ">
      {/* Navbar */}
      <Navbar />

      {/* Home contains all sections: Hero, About, Projects, Contact */}
      <Home />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
