import {
  LayoutDashboard,
  BookOpen,
  ClipboardList,
  MessageSquare,
  BrainCircuit,
} from "lucide-react";

function Sidebar({ page, setPage }) {
  return (
    <div className="sidebar">
      <div className="logo">
  <BrainCircuit size={32} />
  <span>StudyAI</span>
</div>
    <div className="Sidebar-buttons">
      <button onClick={() => setPage("dashboard")}>
  <LayoutDashboard size={18} />
  <span>Dashboard</span>
</button>

<button onClick={() => setPage("topics")}>
  <BookOpen size={18} />
  <span>Topics</span>
</button>

<button onClick={() => setPage("quiz")}>
  <ClipboardList size={18} />
  <span>Quiz</span>
</button>

<button onClick={() => setPage("chat")}>
  <MessageSquare size={18} />
  <span>Chat</span>
</button>
</ div>
    </div>
  );
}

export default Sidebar;