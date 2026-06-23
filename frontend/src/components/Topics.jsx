import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  Layers3,
  BookText,
  Sparkles,
  LoaderCircle,
} from "lucide-react";

function Topics() {
  const [topics, setTopics] = useState("");
  const [notes, setNotes] = useState("");
  const [loadingTopics, setLoadingTopics] = useState(false);
  const [loadingNotes, setLoadingNotes] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("");

  useEffect(() => {
    fetchTopics();
  }, []);

  async function fetchTopics() {
    setLoadingTopics(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/topics");
      const data = await response.json();

      console.log(data);

      setTopics(data.topics || "");
    } catch (err) {
      console.error(err);
      setTopics("");
    }

    setLoadingTopics(false);
  }

  async function generateNotes(topic) {
    setLoadingNotes(true);

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/notes?topic=${encodeURIComponent(topic)}`
      );

      const data = await response.json();

      setNotes(data.notes || "");
    } catch (err) {
      console.error(err);
      setNotes("Failed to generate notes.");
    }

    setLoadingNotes(false);
  }

  return (
    <div>
      <h1 className="page-title">
  <Layers3 size={52} />
  <span>Topics</span>
</h1>

      {loadingTopics ? (
        <div className="loading-box">
          <div className="spinner"></div>
          <h3>
  <LoaderCircle className="spin-icon" size={22} />
  Analyzing your PDF...
</h3>

<p>
  <Sparkles size={16} />
  AI is extracting important study topics.
</p>
        </div>
      ) : (
        <div className="topics-layout">
          {/* LEFT PANEL */}
          <div className="topics-card">
            <h2>Available Topics</h2>

            {(topics || "")
              .split("\n")
              .map((topic) => topic.replace(/^\*\s*/, "").trim())
              .filter((topic) => topic !== "")
              .map((topic, index) => (
                <button
                  key={index}
                  className="topic-button"
                  onClick={() => generateNotes(topic)}
                >
                  {topic}
                </button>
              ))}
          </div>

          {/* RIGHT PANEL */}
          <div className="notes-card">
            <h2>Study Notes</h2>

            {loadingNotes ? (
              <div className="loading-box">
                <div className="spinner"></div>
                <h3>
  <LoaderCircle className="spin-icon" size={22} />
  Generating Notes...
</h3>

<p>
  <BookText size={16} />
  AI is preparing your study material.

</p>
              </div>
            ) : notes ? (
              <div className="markdown-content">
                <ReactMarkdown>{notes}</ReactMarkdown>
              </div>
            ) : (
              <div className="loading-box">
                <div className="empty-notes">
  <BookText size={42} />

  <h3>No Topic Selected</h3>

  <p>
    Select a topic from the left to generate AI-powered study notes.
  </p>
</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Topics;