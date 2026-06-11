import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import UseEffectDemo from "./UseEffectDemo";
import UseRefDemo from "./UseRefDemo";

type Demo = "useState" | "useEffect" | "useRef";

function Root() {
  const [demo, setDemo] = useState<Demo>("useState");

  return (
    <>
      <nav className="nav">
        {(["useState", "useEffect", "useRef"] as Demo[]).map((name) => (
          <button
            key={name}
            className={`nav-btn ${demo === name ? "active" : ""}`}
            onClick={() => setDemo(name)}
          >
            {name}
          </button>
        ))}
      </nav>

      {demo === "useState" && <App />}
      {demo === "useEffect" && <UseEffectDemo />}
      {demo === "useRef" && <UseRefDemo />}
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>
);
