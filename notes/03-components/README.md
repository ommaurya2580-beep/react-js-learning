# Day 3 — React Components

## 1. What is a component?

A component is a reusable, independent piece of a user interface. A page can be split into smaller parts such as a header, navigation bar, profile card and footer.

In modern React, components are commonly JavaScript functions that return JSX.

## 2. Create a function component

A basic function component looks like this:

```jsx
function Welcome() {
  return <h1>Welcome to React!</h1>;
}

export default Welcome;
```

- The function name starts with a capital letter.
- The function returns JSX describing its UI.
- `export default` makes the component available to other files.

## 3. Component naming

Use **PascalCase** for component names, for example `UserProfile` or `ProductCard`.

When JSX sees `<UserProfile />`, it treats it as a React component. Lowercase names such as `<header>` are treated as built-in HTML elements.

## 4. Reuse and compose components

A larger component can be built by placing smaller components inside it. This is called **component composition**.

```jsx
function Header() {
  return <header><h1>My Learning App</h1></header>;
}

function Footer() {
  return <footer><small>Keep learning!</small></footer>;
}

function App() {
  return (
    <main>
      <Header />
      <p>Today we are learning components.</p>
      <Footer />
    </main>
  );
}
```

Here, `App` composes the `Header` and `Footer` components. Each component can be understood and maintained separately.

## 5. Use a component in JSX

Render a component with JSX syntax, such as `<Welcome />`. Do not call a component like a regular function with `Welcome()`; let React render it through JSX.

## 6. Practical example

Open `examples/component-composition.jsx` in this folder. It contains a small page assembled from `Header`, `TopicCard` and `Footer` components.

To try it, copy the example into `src/App.jsx` in a Vite React project and run:

```bash
npm run dev
```

## 7. Common mistakes

| Mistake | Better approach |
|---|---|
| Naming a component `profileCard` | Use `ProfileCard` |
| Writing `<profileCard />` for a custom component | Write `<ProfileCard />` |
| Calling a component directly, such as `Header()` | Render it as `<Header />` |
| Putting an entire page in one huge component | Split the UI into focused, reusable components |

## 8. Practice tasks

1. Create a `Header` component that displays your learning repository name.
2. Create a `ProfileCard` component with a heading and a short paragraph.
3. Create a `Footer` component with a simple copyright message.
4. Render all three inside an `App` component.

## 9. Interview questions

**Q1. What is a React component?**  
A component is a reusable piece of UI. It is commonly written as a JavaScript function that returns JSX.

**Q2. Why do React component names start with a capital letter?**  
Capitalization helps JSX distinguish custom React components from built-in HTML elements.

**Q3. What is component composition?**  
It is the practice of building a larger UI by combining smaller components.

**Q4. How do you render a component?**  
Use JSX syntax such as `<Header />` inside another component's returned JSX.

**Q5. What is the benefit of splitting a UI into components?**  
It makes the UI easier to reuse, understand, test and maintain.

## Quick Revision

- Components are reusable pieces of UI.
- Function component names use PascalCase.
- A function component returns JSX.
- Use `<ComponentName />` to render a component.
- Build larger interfaces by composing smaller components.
