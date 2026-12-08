# Day 6 — Event Handling in React

## 1. What is event handling?

Event handling lets a component respond to user actions such as clicks, typing, form submission, and keyboard input. React uses event props such as `onClick`, `onChange`, and `onSubmit`.

## 2. React event basics

- Use camelCase names: `onClick`, not `onclick`.
- Pass a function: `onClick={handleClick}`.
- Do not call the function while rendering: `onClick={handleClick()}` runs it immediately.
- Pass event details through the handler's event parameter.
- Use `event.preventDefault()` when you need to stop a browser default, such as a form page reload.

## 3. Passing arguments to handlers

Use an inline arrow function when a handler needs extra arguments:

```jsx
<button onClick={() => handleDelete(itemId)}>Delete</button>
```

The arrow function delays the call until the user clicks.

## 4. Event object

React provides an event object to the handler. For an input, `event.target.value` reads the current text:

```jsx
function handleChange(event) {
  console.log(event.target.value);
}
```

## 5. Practice tasks

1. Add a button that changes a message when clicked.
2. Create an input that displays the text as the user types.
3. Add a form submit handler that prevents a page reload.
4. Pass an item ID to a delete handler using an arrow function.

## 6. Interview questions

**Q1. How do you handle a click in React?**  
Pass a function to the `onClick` prop, for example `onClick={handleClick}`.

**Q2. Why is `onClick={handleClick}` different from `onClick={handleClick()}`?**  
The first passes a function for React to call after a click. The second calls the function immediately during rendering.

**Q3. How do you prevent a form's default page reload?**  
Call `event.preventDefault()` inside the form submit handler.

**Q4. How do you pass an argument to an event handler?**  
Wrap the call in an arrow function, such as `onClick={() => handleSelect(id)}`.

## Quick revision

- Event props use camelCase.
- Pass a function, not the result of calling it.
- The handler receives an event object.
- Use `preventDefault()` only when you need to stop the browser's default action.
