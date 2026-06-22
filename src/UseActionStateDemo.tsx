// useActionState — manages the state of an async form action.
//
// React 19 hook that wraps an async function and tracks:
//   - The return value of the action (result)
//   - A dispatch function to trigger it (use as <form action={...}>)
//   - A pending flag (isPending)
//
// This eliminates boilerplate around form submission: loading states,
// error handling, and result display are all handled in one line.

import { useActionState } from "react";

type Result = { ok: boolean; error: string | null };

// Simulates an async API call — validates the name and returns a result.
// The first argument (_prev) is the previous result, useful for accumulators
// or comparison. Here we ignore it.
async function submitName(_prev: Result | null, formData: FormData): Promise<Result> {
  await new Promise((r) => setTimeout(r, 1500));
  const name = formData.get("name") as string;
  if (!name || name.length < 2) {
    return { ok: false, error: "Name must be at least 2 characters." };
  }
  return { ok: true, error: null };
}

export default function UseActionStateDemo() {
  // useActionState returns: [current result, form action, is pending flag]
  const [result, formAction, isPending] = useActionState(submitName, null);

  return (
    <div className="container">
      <code className="label">useActionState — async action state</code>

      <p className="hint">
        <code>useActionState</code> wraps an async action and tracks its state.
        Returns <code>[result, formAction, isPending]</code> — the current return
        value of the action, a dispatch function (use as a form action), and a
        pending flag.
      </p>

      <h2 className="section-title">Update display name</h2>

      <form action={formAction} className="row">
        <input
          className="input"
          name="name"
          placeholder="New display name"
          disabled={isPending}
        />
        <button className="btn" type="submit" disabled={isPending}>
          {isPending ? "Saving..." : "Save"}
        </button>
      </form>

      {isPending && <p className="output">Validating...</p>}
      {result !== null && !isPending && (
        result.ok
          ? <p className="output" style={{ color: "#090" }}>Name updated!</p>
          : <p className="output" style={{ color: "#e00" }}>{result.error}</p>
      )}
    </div>
  );
}
