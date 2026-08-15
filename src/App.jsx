import React from "react";
import ResumeAnimation from "./animation";
import NavBar from "./components/navbar/navbar";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <NavBar />
      <ResumeAnimation />
    </div>
  );
}

export default App;
