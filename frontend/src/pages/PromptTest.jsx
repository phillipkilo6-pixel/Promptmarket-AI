import React, { useState } from "react";
import axios from "axios";

const PromptTest = () => {
  const [promptText, setPromptText] = useState("");
  const [aiOutput, setAiOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setAiOutput("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/preview", // Backend route
        { text: promptText }
      );
      setAiOutput(response.data.result);
    } catch (err) {
      console.error(err);
      setError("Error generating AI output. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">AI Prompt Tester</h1>
      <form onSubmit={handleSubmit} className="mb-4">
        <textarea
          className="w-full border rounded p-2 mb-2"
          rows={5}
          placeholder="Enter your prompt here..."
          value={promptText}
          onChange={(e) => setPromptText(e.target.value)}
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          disabled={loading}
        >
          {loading ? "Generating..." : "Test Prompt"}
        </button>
      </form>

      {error && <p className="text-red-500 mb-2">{error}</p>}

      {aiOutput && (
        <div className="border rounded p-4 bg-gray-50">
          <h2 className="font-semibold mb-2">AI Output:</h2>
          <pre>{aiOutput}</pre>
        </div>
      )}
    </div>
  );
};

export default PromptTest;
