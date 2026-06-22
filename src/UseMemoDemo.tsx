// useMemo — caches (memoizes) the result of an expensive computation
// so it's only re-calculated when its dependencies change.
//
// Without useMemo: every render re-runs the filter on all 10,000 items,
// even if the only thing that changed was an unrelated state variable.
//
// With useMemo: the filter only re-runs when `query` or `items` changes.
// Clicking "Re-render" increments `count` — not a dependency — so the
// cached result is returned instantly.
//
// useMemo is for VALUES. useCallback (its sibling) is for FUNCTIONS.
// Both are about referential stability + skipping expensive work.

import { useState, useMemo } from "react";

export default function UseMemoDemo() {
  // useState initializer function — runs once on mount, not on every render.
  const [items] = useState(() =>
    Array.from({ length: 10000 }, (_, i) => `Item ${i + 1}`),
  );
  const [query, setQuery] = useState("");
  const [count, setCount] = useState(0);

  // The filter function is only called when `items` or `query` changes.
  // Every other re-render (like the `count` button) returns the cached array.
  const filtered = useMemo(() => {
    console.log("Filter ran — dependencies changed");
    return items.filter((item) =>
      item.toLowerCase().includes(query.toLowerCase()),
    );
  }, [items, query]);

  return (
    <div className="container">
      <code className="label">useMemo — memoize expensive computations</code>

      <p className="hint" style={{ marginBottom: 16 }}>
        <code>useMemo</code> caches the result and only re-runs when
        dependencies change. Click "Re-render" — since <code>count</code>{" "}
        isn't a dependency, the cached result is returned (check the console).
      </p>

      <input
        className="input"
        placeholder="Filter 10,000 items..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="row" style={{ marginBottom: 8 }}>
        <button className="btn" onClick={() => setCount((c) => c + 1)}>
          Re-render (clicked {count}×)
        </button>
      </div>

      <p className="output">
        {filtered.length} / {items.length} items match
      </p>

      {filtered.length > 0 ? (
        <ul className="todo-list">
          {filtered.slice(0, 100).map((item) => (
            <li key={item} className="todo-item" style={{ fontSize: 13 }}>
              {item}
            </li>
          ))}
          {filtered.length > 100 && (
            <li className="todo-item hint">...and {filtered.length - 100} more</li>
          )}
        </ul>
      ) : (
        <p className="empty-state">No items match "{query}"</p>
      )}
    </div>
  );
}
