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
        {page === "dashboard" && <Dashboard />}
        {page === "topics" && <Topics />}
        {page === "quiz" && <Quiz setPage={setPage} />}
        {page === "chat" && <Chat />}
      </div>
    </div>
  );
}

export default App;