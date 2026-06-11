import { useState, useEffect, useRef } from "react";

export default function UseRefDemo() {
  // ── Stopwatch ──
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);

  // Refs persist across renders without causing re-renders.
  // Perfect for things like interval IDs or "started at" timestamps.
  const intervalRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  const start = () => {
    setRunning(true);
    startTimeRef.current = Date.now() - elapsed; // resume from where we paused
  };

  const stop = () => {
    setRunning(false);
    // intervalRef holds the ID so we can clear it later
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const reset = () => {
    stop();
    setElapsed(0);
  };

  // This effect manages the interval — notice it references refs (not state)
  // so it doesn't need them in the dependency array. That's the point:
  // refs are stable references you can read without re-running the effect.
  useEffect(() => {
    if (!running) return;

    intervalRef.current = window.setInterval(() => {
      setElapsed(Date.now() - startTimeRef.current!);
    }, 10); // tick every 10ms for smooth display

    return () => {
      clearInterval(intervalRef.current ?? undefined);
      intervalRef.current = null;
    };
  }, [running]);

  // Format milliseconds → mm:ss.SS
  const totalSeconds = elapsed / 1000;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);
  const ms = Math.floor((elapsed % 1000) / 10);

  return (
    <div className="container">
      <code className="label">useRef — mutable values that don't trigger re-renders</code>

      <p className="stopwatch">
        {String(minutes).padStart(2, "0")}:
        {String(seconds).padStart(2, "0")}.
        <span className="ms">{String(ms).padStart(2, "0")}</span>
      </p>

      <div className="row">
        {!running ? (
          <button className="btn" onClick={start}>
            Start
          </button>
        ) : (
          <button className="btn" onClick={stop}>
            Stop
          </button>
        )}
        <button className="btn" onClick={reset}>
          Reset
        </button>
      </div>

      <p className="hint" style={{ marginTop: 24 }}>
        <code>intervalRef</code> holds the interval ID across renders.
        Updating a ref does NOT trigger a re-render — only <code>setElapsed</code> (state) does.
      </p>
    </div>
  );
}
