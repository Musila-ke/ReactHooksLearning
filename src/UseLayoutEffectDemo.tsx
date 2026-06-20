import { useState, useLayoutEffect, useRef } from "react";

export default function UseLayoutEffectDemo() {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  // useLayoutEffect fires AFTER React commits DOM changes but BEFORE the
  // browser paints. This lets us read layout and apply synchronous mutations
  // without a visible flicker.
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
