import React, { useState } from "react";
import "./Dashboard.css";

function Dashboard({ onLogout }) {
  const [isOn, setIsOn] = useState(false);

  return (
    <div className="dashboard">
      <header className="header">
        <h2>🌱 Agrivizon 🌱</h2>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </header>

      {/* Camera Feed */}
      <div className="camera-feed">
        <h3>📷 Live Camera Feed</h3>
        <div className="feed-box"></div>
      </div>

      {/* Toggle */}
      <div className="toggle">
        <label className="switch">
          <input
            type="checkbox"
            checked={isOn}
            onChange={() => setIsOn(!isOn)}
          />
          <span className="slider"></span>
        </label>
        <span>{isOn ? "ON" : "OFF"}</span>
      </div>

      {/* Tank */}
      <div className="status-card">
        <h4>Tank</h4>
        <progress value="80" max="100"></progress>
        <p>80%</p>
      </div>

      {/* Battery */}
      <div className="status-card">
        <h4>Battery</h4>
        <progress value="70" max="100"></progress>
        <p>70%</p>
      </div>

      {/* Farm Status */}
      <div className="farm-status">
        <h4>🌾 Farm Status</h4>
        <p>Rows Covered: 20</p>
        <p>Infection Detected: 15%</p>
      </div>

      {/* Weather */}
      <div className="weather">
        <h4>☀️ Weather</h4>
        <p>Sunny, 28°C</p>
        <p>Humidity: 60%</p>
        <p>Wind: 10 km/h</p>
      </div>
    </div>
  );
}

export default Dashboard;
