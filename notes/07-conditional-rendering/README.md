# Day 7 — Conditional Rendering

Conditional rendering means showing different UI depending on the current state or props.

## 1. Use an `if` statement

Use an ordinary JavaScript condition when the decision is easier to read outside JSX:

```jsx
function Greeting({ isLoggedIn }) {
  if (isLoggedIn) {
    return <h2>Welcome back!</h2>;
  }

  return <h2>Please sign in.</h2>;
}
```

## 2. Use the ternary operator

A ternary is useful when choosing between two short pieces of UI:

```jsx
{isLoading ? <p>Loading...</p> : <p>Content is ready.</p>}
```

## 3. Use logical AND (`&&`)

Use `&&` when an element should appear only when a condition is true:

```jsx
{hasNotifications && <p>You have new notifications.</p>}
```

**Important:** Avoid putting a number directly before `&&` if it can be zero. JavaScript renders the value `0`, so `{items.length && <List />}` can display a visible zero. Prefer `{items.length > 0 && <List />}`.

## 4. Keep conditions readable

- Use `if` for multiple branches or early returns.
- Use a ternary for a simple either/or choice.
- Use `&&` for optional content.
- Move complicated conditions into clearly named variables or helper functions.

## 5. Practice tasks

1. Show a welcome message when a user is logged in and a sign-in message otherwise.
2. Display a loading message while data is loading.
3. Show a notification badge only when the count is greater than zero.
4. Try a list with zero items and confirm that the UI does not render an unwanted `0`.

## 6. Interview questions

**Q1. What is conditional rendering in React?**  
It is the technique of displaying UI based on conditions, usually from props or state.

**Q2. Which JavaScript operators are commonly used for conditional rendering?**  
Common choices are `if/else`, the ternary operator (`?`), and logical AND (`&&`).

**Q3. When should you use a ternary instead of `&&`?**  
Use a ternary when you need to choose between two UI outcomes. Use `&&` when you only need to show something when a condition is true.

**Q4. Why can `{count && <Badge />}` display zero?**  
Because JavaScript's `&&` returns the first falsy operand, and React renders the number `0`. Compare explicitly, such as `count > 0 && <Badge />`.

## Quick Revision

Conditional rendering uses normal JavaScript logic inside React components. Choose the simplest expression that keeps the UI easy to understand.
