import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { MessageSquareText,Send,FilePlusCorner } from "lucide-react";
function Chat() {
  const [question, setQuestion] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

useEffect(() => {
  bottomRef.current?.scrollIntoView({
    behavior: "smooth",
  });
}, [chatHistory, loading]);

  async function askQuestion() {
    if (!question.trim()) return;

    const userMessage = {
      role: "user",
      text: question,
    };

    setChatHistory((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: question,
          history: [...chatHistory, userMessage],
        }),
      });

      const data = await response.json();

      setChatHistory((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.answer,
        },
      ]);
    } catch (err) {
      console.error(err);

      setChatHistory((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "❌ Failed to contact AI assistant.",
        },
      ]);
    }

    setLoading(false);
    setQuestion("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      askQuestion();
    }
  }

  return (
      <div className="chat-page">

    <div className="chat-header">
      <div className="chat-title">
      <MessageSquareText size={52} />
      <span>AI Chat</span>
    </div>

      <button
  className="new-chat-btn"
  onClick={() => {
    setChatHistory([]);
    setQuestion("");
  }}
>
  <FilePlusCorner strokeWidth={2.5} />
  <span>New Chat</span>
</button>
</div>

      <div className="chat-window">
        {chatHistory.length === 0 && (
  <div className="empty-chat">
    <h3>Ask anything about your uploaded notes!</h3>

    <p>Try one of these prompts:</p>

    <div className="suggestions">
      

      <button
        onClick={() =>
          setQuestion("Summarize the uploaded notes.")
        }
      >
        Summarize
      </button>

      <button
        onClick={() =>
          setQuestion("Give me important exam questions.")
        }
      >
        Exam Questions
      </button>

    </div>
  </div>
)}

        {chatHistory.map((message, index) => (
          <div
            key={index}
            className={
              message.role === "user"
                ? "user-message"
                : "ai-message"
            }
          >
            <strong>
              {message.role === "user" ? "You" : "AI"}
            </strong>

            <ReactMarkdown>
              {message.text}
            </ReactMarkdown>
          </div>
        ))}

        {loading && (
          <div className="ai-message">
            <strong>AI</strong>
            <div className="typing-indicator">
  <span></span>
  <span></span>
  <span></span>
</div>
          </div>
        )}

        <div ref={bottomRef}></div>
      </div>

      <div className="chat-input-area">
        <textarea
          rows={3}
          placeholder="Ask a question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <button onClick={askQuestion} className="send-btn">
          <span>Send</span>
          <Send strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}

export default Chat;