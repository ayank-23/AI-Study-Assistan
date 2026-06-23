import { useState } from "react";
import "./App.css";

import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Topics from "./components/Topics";
import Quiz from "./components/Quiz";
import Chat from "./components/Chat";

function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div className="app">
      <Sidebar page={page} setPage={setPage} />

      <div className="main-content">
  <div style={{ display: page === "dashboard" ? "block" : "none" }}>
    <Dashboard />
  </div>

  <div style={{ display: page === "topics" ? "block" : "none" }}>
    <Topics />
  </div>

  <div style={{ display: page === "quiz" ? "block" : "none" }}>
    <Quiz setPage={setPage} />
  </div>

  <div style={{ display: page === "chat" ? "block" : "none" }}>
    <Chat />
  </div>
</div>
    </div>
  );
}

export default App;