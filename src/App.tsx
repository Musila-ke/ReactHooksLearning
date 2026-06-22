// App shell — renders a nav bar + the selected hook demo.
// Each nav button swaps the active page, which unmounts/mounts
// the corresponding demo component.

import { useState } from "react";
import "./App.css";
import UseEffectDemo from "./UseEffectDemo";
import UseRefDemo from "./UseRefDemo";
import UseReducerDemo from "./UseReducerDemo";
import UseLayoutEffectDemo from "./UseLayoutEffectDemo";
import UseActionStateDemo from "./UseActionStateDemo";
import UseMemoDemo from "./UseMemoDemo";

type Page =
  | "useState"
  | "useEffect"
  | "useRef"
  | "useReducer"
  | "useLayoutEffect"
  | "useActionState"
  | "useMemo";

export default function App() {
  const [page, setPage] = useState<Page>("useState");
  const [name, setName] = useState("");

  return (
    <>
      <nav className="nav">
        {(["useState", "useEffect", "useRef", "useReducer", "useLayoutEffect", "useActionState", "useMemo"] as Page[]).map(
          (p) => (
            <button
              key={p}
              className={`nav-btn${page === p ? " active" : ""}`}
              onClick={() => setPage(p)}
            >
              {p}
            </button>
          ),
        )}
      </nav>

      {page === "useState" && (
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
      )}

      {page === "useEffect" && <UseEffectDemo />}
      {page === "useRef" && <UseRefDemo />}
      {page === "useReducer" && <UseReducerDemo />}
      {page === "useLayoutEffect" && <UseLayoutEffectDemo />}
      {page === "useActionState" && <UseActionStateDemo />}
      {page === "useMemo" && <UseMemoDemo />}
    </>
  );
}
