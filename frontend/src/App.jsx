import { useState } from "react";
import axios from "axios";
import Editor from "@monaco-editor/react";
import ReactMarkdown from "react-markdown";

function App() {
  const [code, setCode] = useState("");
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState("javascript");

  const reviewCode = async () => {
    if (!code.trim()) {
      alert("Please enter some code first!");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:3000/ai/review",
        {
          code,
          language,
        }
      );

      setReview(res.data.review);
    } catch (error) {
      console.error(error);
      setReview("Something went wrong while reviewing the code.");
    } finally {
      setLoading(false);
    }
  };

  const clearEditor = () => {
    setCode("");
    setReview("");
  };

  const copyReview = () => {
    navigator.clipboard.writeText(review);
    alert("Review copied!");
  };

  return (
    <div
      style={{
        backgroundColor: "#0f172a",
        minHeight: "100vh",
        padding: "20px",
        color: "white",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "20px",
          fontSize: "2.5rem",
        }}
      >
        AI Code Reviewer
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "20px",
        }}
      >
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "8px",
            fontSize: "16px",
          }}
        >
          <option value="javascript">JavaScript</option>
          <option value="java">Java</option>
          <option value="cpp">C++</option>
          <option value="python">Python</option>
        </select>
      </div>

      <div
        style={{
          display: "flex",
          gap: "20px",
        }}
      >
        {/* Editor Section */}
        <div
          style={{
            flex: 1,
          }}
        >
          <h2>Code Editor</h2>

          <Editor
            height="650px"
            language={language}
            theme="vs-dark"
            value={code}
            onChange={(value) => setCode(value || "")}
          />
        </div>

        {/* Review Section */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#1e293b",
            borderRadius: "10px",
            padding: "20px",
            height: "650px",
            overflowY: "auto",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "15px",
            }}
          >
            <h2>AI Review</h2>

            {review && (
              <button
                onClick={copyReview}
                style={{
                  padding: "8px 12px",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Copy Review
              </button>
            )}
          </div>

          {loading ? (
            <h3>Reviewing...</h3>
          ) : (
            <ReactMarkdown>
              {review || "Review will appear here..."}
            </ReactMarkdown>
          )}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        <button
          onClick={reviewCode}
          style={{
            padding: "12px 24px",
            fontSize: "18px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Review Code
        </button>

        <button
          onClick={clearEditor}
          style={{
            padding: "12px 24px",
            fontSize: "18px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Clear
        </button>
      </div>
    </div>
  );
}

export default App;