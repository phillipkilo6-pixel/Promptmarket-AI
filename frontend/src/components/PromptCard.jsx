import React from "react";
import { Link } from "react-router-dom";

const PromptCard = ({ prompt }) => (
  <div className="border p-4 rounded shadow hover:shadow-lg">
    <h2 className="font-bold text-lg">{prompt.title}</h2>
    <p>{prompt.description}</p>
    <p>Price: ${prompt.price}</p>
    <Link to={`/prompt/${prompt._id}`} className="text-blue-500 mt-2 block">View</Link>
  </div>
);

export default PromptCard;
