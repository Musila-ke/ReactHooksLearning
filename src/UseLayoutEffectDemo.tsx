// useLayoutEffect — fires synchronously AFTER React commits DOM changes
// but BEFORE the browser paints.
//
// This is the key difference from useEffect:
//   useEffect        → fire after paint          (no visual delay, but user sees flash)
//   useLayoutEffect  → fire before paint         (blocks paint, no flash)
//
// Use useLayoutEffect when you need to:
//   - Measure DOM nodes (getBoundingClientRect, offsetHeight, scrollWidth)
//   - Apply synchronous DOM mutations before the user sees anything
//   - Animate from a measured value on mount
//
// For most other side effects, useEffect is the right choice — useLayoutEffect
// blocks the browser from painting, so overusing it makes your app feel slow.

import { useState, useLayoutEffect, useRef } from "react";

export default function UseLayoutEffectDemo() {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  // This reads the DOM and updates state before the browser paints.
  // If this were useEffect, the measured height would appear one frame late,
  // causing a visible flash.
  useLayoutEffect(() => {
    setHeight(ref.current?.getBoundingClientRect().height ?? 0);
  }, [expanded]);

  return (
    <div className="container">
      <code className="label">useLayoutEffect — measure DOM before paint</code>

      <div
        ref={ref}
        className="layout-box"
        style={{ padding: expanded ? 48 : 16 }}
      >
        {expanded ? "Expanded" : "Collapsed"}
      </div>

      <p className="output">Measured height: {height}px</p>
      <button className="btn" onClick={() => setExpanded(!expanded)}>
        {expanded ? "Collapse" : "Expand"}
      </button>

      <p className="hint" style={{ marginTop: 24 }}>
        <code>useLayoutEffect</code> measures the element after React commits the new DOM
        but before the browser paints. The measured height is available on the same frame —
        no flash. With <code>useEffect</code> the measurement would happen <em>after</em> paint.
      </p>

      <h2 className="section-title" style={{ marginTop: 32 }}>
        When to use
      </h2>
      <ul className="hint" style={{ paddingLeft: 20 }}>
        <li>Measuring DOM nodes (getBoundingClientRect, offsetHeight, scrollWidth)</li>
        <li>Applying synchronous DOM mutations before paint</li>
        <li>Animations that need to start from a measured value on mount</li>
      </ul>
    </div>
  );
}
