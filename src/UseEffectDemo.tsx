import { useState, useEffect } from "react";

export default function UseEffectDemo() {
  // ── 1. Auto-counter with setInterval ──
  const [count, setCount] = useState(0);
  const [running, setRunning] = useState(false);

  // This effect runs when `running` changes.
  // It sets up an interval when running is true, cleans it up when false.
  useEffect(() => {
    if (!running) return; // skip setting up if paused

    const id = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 300);

    // Cleanup: React calls this when the component unmounts
    // OR right before this effect re-runs (when `running` changes).
    return () => clearInterval(id);
  }, [running]);

  // ── 2. Window resize tracker ──
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const onResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", onResize);

    // Cleanup removes the listener so we don't leak memory
    return () => window.removeEventListener("resize", onResize);
  }, []); // Empty deps = runs once on mount, cleans up on unmount

  return (
    <div className="container">
      <code className="label">useEffect — side effects</code>

      <h2 className="section-title">1. Auto-counter (setInterval)</h2>
      <p className="output">Count: {count}</p>
      <button className="btn" onClick={() => setRunning((r) => !r)}>
        {running ? "Pause" : "Start"}
      </button>

      <h2 className="section-title" style={{ marginTop: 32 }}>
        2. Window resize listener
      </h2>
      <p className="output">Window width: {windowWidth}px</p>
      <p className="hint">Resize the browser to see the value update.</p>
    </div>
  );
}
