import { useState } from "react";
import Dashboard from "./Dashboard";
import Projects from "../Projects";

export default function MainDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div>
      <div className="tab-buttons">
        <button onClick={() => setActiveTab("dashboard")}>Dashboard</button>
        <button onClick={() => setActiveTab("projects")}>Projects</button>
      </div>

      <div className="tab-content">
        {activeTab === "dashboard" && <Dashboard />}
        {activeTab === "projects" && <Projects />}
      </div>
    </div>
  );
}
