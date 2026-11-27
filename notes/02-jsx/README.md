# Day 2 — JSX

## 1. What is JSX?

JSX stands for **JavaScript XML**. It is a syntax extension that lets us write HTML-like markup inside JavaScript.

React projects commonly use JSX to describe what the user interface should look like. A build tool such as Vite transforms JSX into JavaScript that the browser can run.

JSX is not plain HTML, even though the syntax looks familiar.

## 2. Why do we use JSX?

- It keeps the UI structure close to the JavaScript logic that describes it.
- It makes component output easier to read.
- JavaScript expressions can be placed directly inside the markup.
- Tooling can report many markup mistakes while developing.

React can be used without JSX, but JSX is the common approach in most React projects.

## 3. Write a JSX expression

Use curly braces `{}` to place a JavaScript expression inside JSX:

```jsx
const learnerName = "React Learner";
const completedTopics = 1;

<h1>Hello, {learnerName}!</h1>
<p>Topics completed: {completedTopics + 1}</p>
```

You can use values, calculations, function calls and ternary expressions inside braces. You cannot put JavaScript statements such as a normal `if` block or `for` loop directly inside JSX braces.

## 4. JSX rules to remember

### Return one parent element

Adjacent JSX elements need one parent. Use a normal element or a Fragment:

```jsx
function Welcome() {
  return (
    <>
      <h1>Welcome</h1>
      <p>Let's learn JSX.</p>
    </>
  );
}
```

A Fragment groups elements without adding an extra DOM element.

### Close every element

JSX elements must be closed. For example, write `<input />` and `<img />` rather than leaving these tags open.

### Use React-friendly attribute names

- Use `className` instead of `class`.
- Use `htmlFor` instead of `for` on a label.
- Use camelCase for most event props, such as `onClick`.
- Pass a JavaScript object to the `style` prop, for example `style={{ fontSize: 18 }}`.

### Put JavaScript values inside braces

Use `title="My page"` for a string literal and `title={pageTitle}` for a JavaScript variable.

## 5. Practical example

Open `examples/jsx-basics.jsx` in this folder. It demonstrates:
- Rendering a JavaScript variable inside a heading
- Displaying a calculated value
- Using `className`
- Connecting a label and input with `htmlFor` and `id`

To try it, copy the example into `src/App.jsx` in your Vite React project and run:

```bash
npm run dev
```

## 6. Common mistakes

| Incorrect | Correct |
|---|---|
| `class="card"` | `className="card"` |
| `<input>` | `<input />` |
| Returning two sibling elements directly | Wrap them in a parent or Fragment |
| `<h1>{if (ready) "Yes"}</h1>` | Use a ternary expression: `<h1>{ready ? "Yes" : "No"}</h1>` |

React escapes text values inserted through JSX by default. Avoid inserting untrusted HTML with `dangerouslySetInnerHTML`.

## 7. Practice tasks

1. Change the learner name in the example to your own name.
2. Add a variable for the number of practice questions you completed and display it.
3. Add a label and text input for your next learning goal.
4. Replace a string literal in the JSX with a JavaScript variable.

## 8. Interview questions

**Q1. What is JSX?**  
JSX is a JavaScript syntax extension used to describe React UI with HTML-like markup.

**Q2. Does the browser understand JSX directly?**  
No. A build tool or compiler transforms JSX into JavaScript before it runs in the browser.

**Q3. Why do we use `className` instead of `class`?**  
React uses `className` as the JSX prop for setting an element's CSS class.

**Q4. How can you write JavaScript inside JSX?**  
Place a JavaScript expression inside curly braces, such as `{userName}` or `{price * quantity}`.

**Q5. What is a Fragment?**  
A Fragment groups multiple JSX elements without adding an extra DOM node.

## Quick Revision

- JSX lets us write HTML-like UI markup inside JavaScript.
- Use curly braces for JavaScript expressions.
- Return one parent element or use a Fragment.
- Close all JSX tags and use names such as `className` and `htmlFor`.
- JSX is transformed into JavaScript by the project's tooling.
