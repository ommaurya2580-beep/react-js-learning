# Day 5 — State & useState in React

## 1. What is state?

State is data that a component remembers between renders. When state changes, React renders the component again so the UI can show the latest value.

Use state for values that can change while someone uses the interface, such as a counter, selected tab, form input, or shopping-cart quantity.

## 2. The useState Hook

Import `useState` from React and call it at the top level of a function component:

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return <p>Count: {count}</p>;
}
```

- `count` is the current state value.
- `setCount` is the setter function used to request an update.
- `0` is the initial value, used when the component first renders.

## 3. Update state from an event

Call the setter instead of changing the state variable directly:

```jsx
<button onClick={() => setCount(count + 1)}>
  Increase
</button>
```

For updates based on the previous value, prefer the functional updater:

```jsx
setCount(previousCount => previousCount + 1);
```

This is especially useful when several updates may be queued before React renders again.

## 4. State is not a normal variable

Do not do this:

```jsx
count = count + 1; // Incorrect: do not mutate state
```

A normal local variable does not tell React to render again. Use the setter returned by `useState`.

## 5. Rules of Hooks

- Call Hooks at the top level of a React function component or custom Hook.
- Do not call Hooks inside loops, conditions, or nested functions.
- Call Hooks from React components or custom Hooks, not ordinary JavaScript functions.

## 6. Practical example

Open `examples/counter.jsx`. It demonstrates a counter with increment, decrement and reset actions. Copy it into `src/App.jsx` in a React project to try it.

## 7. Practice tasks

1. Add a button that increases the counter by 5.
2. Add a second state variable to track how many times Reset was clicked.
3. Prevent the counter from going below zero.
4. Build a simple like button that toggles between Like and Liked.

## 8. Interview questions

**Q1. What is state in React?**  
State is component data that React remembers between renders. Updating it with its setter causes React to render the component with the new value.

**Q2. What does useState return?**  
It returns an array containing the current state value and a setter function.

**Q3. Why should we not modify state directly?**  
Direct mutation does not properly notify React about an update. Use the setter function so React can schedule a render.

**Q4. What is the functional state update form?**  
It passes a function to the setter, such as `setCount(previous => previous + 1)`. Use it when the next value depends on the previous value.

**Q5. Can Hooks be called inside an if statement?**  
No. Hooks must be called at the top level so React can preserve their call order between renders.

## Quick Revision

- Props are inputs passed into a component; state is data the component manages.
- `useState(initialValue)` creates a state variable and its setter.
- Use the setter to update state; do not mutate it directly.
- Use functional updates when the next state depends on the previous state.
