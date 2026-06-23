import { useState } from "react";
import { FileUp } from "lucide-react";

function Dashboard() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  async function uploadPDF() {
    if (!file) {
      alert("Please select a PDF first.");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://127.0.0.1:8000/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      alert(data.status || "PDF uploaded successfully!");
    } catch (error) {
      alert("Upload failed.");
      console.error(error);
    }

    setLoading(false);
  }

  return (
    <div>
      <h1 className="hero-title">
  Master Your Studies with AI 
</h1>

<p className="hero-subtitle">
  Upload PDFs, generate notes, practice quizzes,
  and chat with your personal AI tutor.
</p>
      

      <div className="dashboard-card">
  <h2>Upload Your Study Material</h2>

  <label htmlFor="pdf-upload" className="upload-zone">
  <div className="upload-icon">
    <FileUp size={64} strokeWidth={1.5} />
  </div>

  <h3>
    {file ? "PDF Ready!" : "Drag & Drop your PDF here"}
  </h3>

  <p>
    {file ? file.name : "or click anywhere to browse your files"}
  </p>

  <small>Supports PDF files</small>
</label>

  <input
    id="pdf-upload"
    type="file"
    accept=".pdf"
    className="hidden-file-input"
    onChange={(e) => setFile(e.target.files[0])}
  />

  <button
    className="upload-btn"
    onClick={uploadPDF}
    disabled={!file || loading}
  >
    {loading ? "Uploading..." : "Upload PDF"}
  </button>
</div>
<div className="feature-grid">
  <div className="feature-card">
    📚
    <h3>Smart Notes</h3>
    <p>Generate concise AI-powered summaries.</p>
  </div>

  <div className="feature-card">
    📝
    <h3>Interactive Quizzes</h3>
    <p>Practice with personalized MCQs.</p>
  </div>

  <div className="feature-card">
    💬
    <h3>AI Tutor</h3>
    <p>Ask questions and understand concepts faster.</p>
  </div>
</div>
    </div>

    
  );
}

export default Dashboard;