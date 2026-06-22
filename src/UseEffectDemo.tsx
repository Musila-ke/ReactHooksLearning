// useEffect — synchronizes a component with an external system.
//
// Every effect runs AFTER the browser paints (unlike useLayoutEffect).
// The cleanup function (returned from the effect) runs on unmount or
// before the effect re-runs — prevents stale subscriptions and memory leaks.
//
// Dependency array rules:
//   []     — runs once on mount, cleans up on unmount
//   [a, b] — re-runs when a or b change
//   no deps — runs on every render (rarely what you want)

import { useState, useEffect } from "react";

export default function UseEffectDemo() {
  // ── 1. Auto-counter with setInterval ──
  const [count, setCount] = useState(0);
  const [running, setRunning] = useState(false);

  // The effect sets up an interval when `running` is true, tears it down when false.
  // Cleanup is critical here — without it, intervals would accumulate on every re-run.
  useEffect(() => {
    if (!running) return;

    const id = setInterval(() => {
      setCount((prev) => prev + 1); // functional update avoids stale closure on `count`
    }, 300);

    return () => clearInterval(id);
  }, [running]);

  // ── 2. Window resize tracker ──
  // Empty-deps effect: runs once to attach the listener, removes it on unmount.
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const onResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", onResize);

    return () => window.removeEventListener("resize", onResize);
  }, []);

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
