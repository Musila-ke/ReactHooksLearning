import { useState } from "react";
import "./App.css";
import UseEffectDemo from "./UseEffectDemo";
import UseRefDemo from "./UseRefDemo";
import UseReducerDemo from "./UseReducerDemo";
import UseLayoutEffectDemo from "./UseLayoutEffectDemo";
import UseActionStateDemo from "./UseActionStateDemo";

type Page =
  | "useState"
  | "useEffect"
  | "useRef"
  | "useReducer"
  | "useLayoutEffect"
  | "useActionState";

export default function App() {
  const [page, setPage] = useState<Page>("useState");
  const [name, setName] = useState("");

  return (
    <>
      <nav className="nav">
        {(["useState", "useEffect", "useRef", "useReducer", "useLayoutEffect", "useActionState"] as Page[]).map(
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
    </>
  );
}
