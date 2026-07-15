import { useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [model, setModel] = useState("");
  const [issue, setIssue] = useState("");
  const [responseText, setResponseText] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSupportRequest() {
    if (!model || !issue) {
      setResponseText("⚠️ Please enter both laptop model and issue.");
      return;
    }

    setLoading(true);
    setResponseText("");

    const prompt = `I have a laptop with this model: ${model}. The user reports this issue: ${issue}. 
Provide simple troubleshooting steps and possible causes within 1 paragraph.`

    try {
      const response = await axios({
        url: `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyDwXBi5BmeCmAGE_TN9S9Lg57WzJnBZCA4`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        data: {
          contents: [
            {
              parts: [
                { text: prompt }
              ]
            }
          ]
        }
      });

      const botReply =
        response.data.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response received.";

      setResponseText(botReply);

    } catch (error) {
      console.error(error);
      setResponseText("Something went wrong… please try again.");
    }
    setLoading(false);
  }

  return (
    <div className="container">
      <h1 className="title">💻 Laptop Support AI</h1>

      <input
        type="text"
        placeholder="Enter Laptop Model"
        value={model}
        onChange={(e) => setModel(e.target.value)}
        className="input-box"
      />

      <textarea
        placeholder="Describe the issue (e.g. screen flickering)"
        value={issue}
        onChange={(e) => setIssue(e.target.value)}
        className="input-box textarea"
      ></textarea>

      <button
        className={`btn ${loading ? 'loading' : ''}`}
        onClick={handleSupportRequest}
      >
        {loading ? "Thinking..." : "Diagnose Issue"}
      </button>

      <div className={`response-box ${loading ? 'fade-in' : 'fade-in'}`}>
        {loading ? "🤔 Generating support suggestions..." : responseText}
      </div>
    </div>
  );
}

export default App;
