# Day 4 — Props in React

## 1. What are props?

Props (short for properties) are inputs that a parent component passes to a child component. They let us reuse the same component with different data.

For example, one `StudentCard` component can display details for many students. The parent supplies each student's name and course through props.

## 2. Pass props to a component

Write attributes when using a component:

```jsx
<StudentCard name="Om" course="React JS" />
```

React makes these values available to the child component through its `props` parameter.

## 3. Receive props with a function component

You can receive the props object and read its properties:

```jsx
function StudentCard(props) {
  return <h2>{props.name} is learning {props.course}</h2>;
}
```

A common style is to destructure the properties in the function parameter:

```jsx
function StudentCard({ name, course }) {
  return <h2>{name} is learning {course}</h2>;
}
```

Both approaches read the same props. Destructuring is often shorter when a component uses several properties.

## 4. Pass different data types

Props can contain strings, numbers, booleans, arrays, objects and functions.

```jsx
<StudentCard
  name="Om"
  week={4}
  isLearning={true}
  topics={["JSX", "Components", "Props"]}
/>
```

Use curly braces for JavaScript expressions such as numbers, booleans, arrays, objects and variables. A quoted value such as `name="Om"` is a string.

## 5. Set default values

You can provide a fallback in the destructured parameter:

```jsx
function StudentCard({ name, course = "React JS" }) {
  return <p>{name} is learning {course}</p>;
}
```

The default is used when `course` is `undefined`. It is not used just because a value is an empty string or `null`.

## 6. The special children prop

Anything placed between a component's opening and closing tags is passed through `props.children`.

```jsx
function Panel({ children }) {
  return <section className="panel">{children}</section>;
}

function App() {
  return (
    <Panel>
      <h2>Keep practising</h2>
      <p>Small steps build strong skills.</p>
    </Panel>
  );
}
```

This makes a component flexible because the parent decides what content appears inside the panel.

## 7. Props are read-only

A child component should not change its props. Do not assign a new value to a prop or mutate an object/array received through props.

If data needs to change, the parent should manage that data (for example, with state) and pass the current value and any required callback to the child. State and callbacks will be covered in later topics.

## 8. Practical example

Open `examples/props-basics.jsx`. It shows one reusable `StudentCard` receiving different values, a default course value, and a `Panel` using `children`.

To practise it, copy the example into `src/App.jsx` in a Vite React project and run:

```bash
npm run dev
```

## 9. Common mistakes

| Mistake | Better approach |
|---|---|
| Writing `week="4"` when a number is needed | Write `week={4}` |
| Forgetting to receive a prop in the child | Add it to the parameter or use `props.name` |
| Trying to change `props.name` | Keep props read-only; let the parent own changing data |
| Using the same hard-coded content in every card | Pass different values to each component |
| Forgetting that `children` is a prop | Receive it with `function Panel({ children })` |

## 10. Practice tasks

1. Create a `BookCard` component that receives `title`, `author` and `price`.
2. Render three `BookCard` components with different values.
3. Give the `author` prop a default value such as `"Unknown author"`.
4. Create a `MessageBox` component that displays whatever is passed between its tags using `children`.
5. Try passing a number and a boolean, and check their types in the rendered output.

## 11. Interview questions

**Q1. What are props in React?**  
Props are read-only inputs passed from a parent component to a child component.

**Q2. Why do we use props?**  
Props make components reusable by allowing the parent to provide different data to the same component.

**Q3. Can a child component modify its props?**  
No. Props should be treated as read-only. The parent owns the data and can pass updated values when needed.

**Q4. What is prop destructuring?**  
It is a JavaScript feature that lets a component take specific properties directly from the props object, for example `function Card({ title })`.

**Q5. What is `props.children`?**  
It contains the content placed between a component's opening and closing tags.

## Quick Revision

- Props pass data from parent to child.
- Props can hold strings, numbers, booleans, arrays, objects and functions.
- Destructuring makes props easier to read.
- Default parameter values can provide fallbacks.
- `children` contains nested content.
- Treat props as read-only.
