# Day 9 — useEffect

## 1. What is an Effect?

An Effect lets a component synchronize with something outside React after a render. Common examples include browser event listeners, timers, subscriptions, and manually managed network connections.

Do not use an Effect for values that can be calculated during rendering. For example, filter an array directly instead of copying filtered data into state with an Effect.

## 2. Basic syntax

```jsx
import { useEffect, useState } from "react";

function PageTitle() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <button onClick={() => setCount((value) => value + 1)}>
      Count: {count}
    </button>
  );
}

export default PageTitle;
```

The Effect runs after React commits the render. When `count` changes, React runs the previous cleanup (if provided) before running the Effect again.

## 3. Dependency array

- No dependency array: the Effect runs after every committed render.
- `[]`: the Effect runs after the initial mount (and is re-run in development Strict Mode to help find unsafe Effects).
- `[value]`: the Effect re-runs when a dependency changes.

Include every reactive value used by the Effect. Do not silence dependency warnings just to force a desired timing.

## 4. Cleanup

Return a cleanup function when an Effect creates something that must be stopped or removed, such as an event listener or timer.

```jsx
import { useEffect, useState } from "react";

function WindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    function updateWidth() {
      setWidth(window.innerWidth);
    }

    window.addEventListener("resize", updateWidth);
    updateWidth();

    return () => {
      window.removeEventListener("resize", updateWidth);
    };
  }, []);

  return <p>Window width: {width}px</p>;
}

export default WindowWidth;
```

Cleanup prevents stale listeners from accumulating when the component unmounts.

## 5. Common mistakes

- Using an Effect to calculate derived values that can be computed during render.
- Missing dependencies and reading stale values.
- Forgetting to clean up subscriptions, timers, or event listeners.
- Assuming an Effect runs before the browser paints.
- Treating Effects as a replacement for event handlers. User-triggered work usually belongs in the event handler.

## 6. Practice tasks

1. Build a counter that updates `document.title` with the current count.
2. Add a resize listener and show the current window width.
3. Unmount the component and confirm the listener is removed.
4. Remove the dependency array from an example and observe how often it runs.
5. Explain why a filtered list usually does not need an Effect.

## 7. Interview questions

**Q1. What is `useEffect` used for?**  
It synchronizes a component with external systems after rendering, such as browser APIs, subscriptions, and timers.

**Q2. What does the dependency array do?**  
It tells React which reactive values the Effect depends on, so React can re-run it when those values change.

**Q3. Why do we return a cleanup function?**  
To undo or stop work started by the Effect, such as removing an event listener or clearing a timer.

**Q4. Does an empty dependency array mean an Effect runs exactly once in every environment?**  
It runs after the initial mount in normal production behavior, but development Strict Mode may perform an extra setup-and-cleanup cycle to reveal bugs.

**Q5. Should every data transformation use `useEffect`?**  
No. Values that can be calculated from props or state during rendering should normally be calculated directly.

## Quick Revision

- Effects synchronize React with external systems.
- Dependencies must include reactive values used by the Effect.
- Return cleanup for listeners, timers, and subscriptions.
- Prefer render-time calculations and event handlers when an Effect is unnecessary.
