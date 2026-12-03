import { useState } from "react";

// Day 5: A small counter using the useState Hook.
// Copy this component into src/App.jsx in a React project.

function Counter() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount(previousCount => previousCount + 1);
  }

  function decrease() {
    setCount(previousCount => Math.max(0, previousCount - 1));
  }

  function reset() {
    setCount(0);
  }

  return (
    <main>
      <h1>React Counter</h1>
      <p aria-live="polite">Current count: {count}</p>

      <button onClick={decrease} disabled={count === 0}>
        Decrease
      </button>
      <button onClick={increase}>Increase</button>
      <button onClick={reset}>Reset</button>
    </main>
  );
}

export default Counter;
