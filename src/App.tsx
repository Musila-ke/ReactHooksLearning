import { useState } from "react";
import "./App.css";

export default function App() {
  const [name, setName] = useState("");

  return (
    <div className="container">
      <code className="label">const [name, setName] = useState("")</code>

      <input
        className="input"
        placeholder="Type something..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p className="output">You typed: {name}</p>
    </div>
  );
}
