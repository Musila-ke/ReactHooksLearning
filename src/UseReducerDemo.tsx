import { useReducer, useState } from "react";

type Todo = { id: number; text: string; done: boolean };

type Action =
  | { type: "add"; text: string }
  | { type: "toggle"; id: number }
  | { type: "delete"; id: number };

function reducer(todos: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case "add":
      return [
        ...todos,
        { id: Date.now(), text: action.text, done: false },
      ];
    case "toggle":
      return todos.map((t) =>
        t.id === action.id ? { ...t, done: !t.done } : t,
      );
    case "delete":
      return todos.filter((t) => t.id !== action.id);
  }
}

export default function UseReducerDemo() {
  const [todos, dispatch] = useReducer(reducer, []);
  const [text, setText] = useState("");

  return (
    <div className="container">
      <code className="label">
        useReducer — complex state logic
      </code>

      <p className="hint">
        A <strong>reducer</strong> takes the current state + an action, and
        returns the next state. <code>useReducer</code> returns the current
        state and a <code>dispatch</code> function — call it with an action
        object to trigger a state change.
      </p>

      <h2 className="section-title">Todo list</h2>

      <div className="row">
        <input
          className="input"
          placeholder="What needs doing?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && text.trim()) {
              dispatch({ type: "add", text: text.trim() });
              setText("");
            }
          }}
        />
        <button
          className="btn"
          disabled={!text.trim()}
          onClick={() => {
            dispatch({ type: "add", text: text.trim() });
            setText("");
          }}
        >
          Add
        </button>
      </div>

      {todos.length === 0 ? (
        <p className="empty-state">No todos yet. Type one above and hit Enter.</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <label className="todo-label">
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => dispatch({ type: "toggle", id: todo.id })}
                />
                <span className={todo.done ? "done" : ""}>{todo.text}</span>
              </label>
              <button
                className="btn-small"
                onClick={() => dispatch({ type: "delete", id: todo.id })}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="hint" style={{ marginTop: 24 }}>
        The reducer pattern keeps state transitions predictable: same state + same action
        always produce the same result. Great for undo/redo, complex forms, or any flow
        where one action affects multiple pieces of state.
      </p>
    </div>
  );
}
