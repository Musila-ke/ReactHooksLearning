// useRef — persistent mutable values that DON'T trigger re-renders when updated.
//
// Two common use cases:
//   1. DOM references (accessing elements imperatively)
//   2. Mutable values that need to survive across renders (interval IDs, timestamps, etc.)
//
// Key distinction from state:   ref.current = x  → no re-render
//                               setState(x)      → triggers re-render

import { useState, useEffect, useRef } from "react";

export default function UseRefDemo() {
  // ── Stopwatch ──
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);

  // intervalRef persists across renders without causing re-renders.
  // If we stored this in state, every interval tick would re-render the component.
  const intervalRef = useRef<number | null>(null);

  // startTimeRef holds the base timestamp so we can compute elapsed correctly
  // even after stop/start cycles (resume from where we paused).
  const startTimeRef = useRef<number | null>(null);

  const start = () => {
    setRunning(true);
    startTimeRef.current = Date.now() - elapsed;
  };

  const stop = () => {
    setRunning(false);
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const reset = () => {
    stop();
    setElapsed(0);
  };

  // This effect references refs (not state) so it doesn't need them in the
  // dependency array. Ref objects are stable references — reading .current
  // doesn't require re-running the effect.
  useEffect(() => {
    if (!running) return;

    intervalRef.current = window.setInterval(() => {
      setElapsed(Date.now() - startTimeRef.current!);
    }, 10);

    return () => {
      clearInterval(intervalRef.current ?? undefined);
      intervalRef.current = null;
    };
  }, [running]);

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
          <button className="btn" onClick={start}>Start</button>
        ) : (
          <button className="btn" onClick={stop}>Stop</button>
        )}
        <button className="btn" onClick={reset}>Reset</button>
      </div>

      <p className="hint" style={{ marginTop: 24 }}>
        <code>intervalRef</code> holds the interval ID across renders.
        Updating a ref does NOT trigger a re-render — only <code>setElapsed</code> (state) does.
      </p>
    </div>
  );
}
