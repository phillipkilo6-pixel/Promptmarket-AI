import React, { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axios.js";
import { AuthContext } from "../context/AuthContext.jsx";

const PromptDetails = () => {
  const { id } = useParams();
  const { token } = useContext(AuthContext);

  const [prompt, setPrompt] = useState(null);
  const [userInput, setUserInput] = useState("");
  const [previewResult, setPreviewResult] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch prompt details
  useEffect(() => {
    const fetchPrompt = async () => {
      try {
        const res = await axios.get(`/prompts/${id}`);
        setPrompt(res.data);
      } catch (err) {
        console.error("Error fetching prompt:", err);
      }
    };
    fetchPrompt();
  }, [id]);

  // Handle AI preview
  const handlePreview = async () => {
    if (!userInput) return;
    setLoading(true);
    try {
      const res = await axios.post(
        "/preview",
        { text: userInput },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setPreviewResult(res.data.result);
    } catch (err) {
      console.error("AI preview error:", err);
      setPreviewResult("Error generating preview");
    } finally {
      setLoading(false);
    }
  };

  // Handle Stripe checkout
  const handleBuy = async () => {
    if (!token) return alert("Please login to purchase");
    try {
      const res = await axios.post(
        "/purchase",
        { promptId: id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const { sessionId } = res.data;

      const stripe = window.Stripe(import.meta.env.VITE_STRIPE_KEY);
      await stripe.redirectToCheckout({ sessionId });
    } catch (err) {
      console.error("Stripe checkout error:", err);
      alert("Error processing purchase");
    }
  };

  if (!prompt) return <div className="p-4">Loading...</div>;

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">{prompt.title}</h1>
      <p className="mb-2">{prompt.description}</p>
      <p className="mb-2">Price: ${prompt.price}</p>
      <p className="mb-4">
        Tags: {prompt.tags?.join(", ") || "No tags"}
      </p>

      <div className="mb-4">
        <textarea
          className="w-full border p-2 rounded mb-2"
          placeholder="Type your input to test this prompt..."
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={handlePreview}
          disabled={loading}
        >
          {loading ? "Generating..." : "Test Prompt"}
        </button>
      </div>

      {previewResult && (
        <div className="border p-2 rounded bg-gray-50 mb-4">
          <strong>Preview Output:</strong>
          <pre>{previewResult}</pre>
        </div>
      )}

      <button
        className="bg-green-500 text-white px-4 py-2 rounded"
        onClick={handleBuy}
      >
        Buy Prompt
      </button>
    </div>
  );
};

export default PromptDetails;
