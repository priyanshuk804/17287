import React from "react";
import UrlShortener from "./components/UrlShortener";
import "./App.css";

function App() {
  return (
    <div className="center-container">
      <div className="center-box">
        <h1 className="text-center p-3">React URL Shortener</h1>
        <UrlShortener />
      </div>
    </div>
  );
}

export default App;
