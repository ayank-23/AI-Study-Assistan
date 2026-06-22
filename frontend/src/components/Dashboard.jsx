import { useState } from "react";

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
      <h1>🤖 AI Study Assistant</h1>
      <p>Upload your study material and let AI help you learn faster.</p>

      <div className="dashboard-card">
        <h2>📄 Upload PDF</h2>

        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button onClick={uploadPDF}>
          {loading ? "Uploading..." : "Upload PDF"}
        </button>
      </div>
    </div>
  );
}

export default Dashboard;