import {
  LayoutDashboard,
  BookOpen,
  ClipboardList,
  MessageSquare,
} from "lucide-react";

function Sidebar({ page, setPage }) {
  return (
    <div className="sidebar">
      <h2 className="logo">🤖 Study AI</h2>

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
    </div>
  );
}

export default Sidebar;