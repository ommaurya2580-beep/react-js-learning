# Day 10 — Forms and Controlled Components

Forms collect information from users. In React, a common approach is to keep each input value in component state and update it with an event handler. This is called a **controlled component**.

## 1. Controlled vs. uncontrolled inputs

- **Controlled input:** React state is the source of truth. Pass a `value` prop and update it with `onChange`.
- **Uncontrolled input:** The browser keeps the current value in the DOM. React usually reads it with a ref or when the form is submitted.

Use controlled inputs when the UI needs to respond to the current value, such as live previews, conditional fields, or custom validation. Uncontrolled inputs can be simpler for small forms where values are only needed on submit.

## 2. Basic controlled input

```jsx
import { useState } from "react";

function NameField() {
  const [name, setName] = useState("");

  return (
    <label>
      Your name
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
    </label>
  );
}

export default NameField;
```

The input displays the state value. Every change calls `setName`, causing React to render the updated value.

## 3. Handling multiple fields

A form can store related values in one object:

```jsx
const [form, setForm] = useState({
  name: "",
  email: "",
});

function handleChange(event) {
  const { name, value } = event.target;

  setForm((currentForm) => ({
    ...currentForm,
    [name]: value,
  }));
}
```

Each input needs a `name` that matches a key in the state object. Spread the previous object so updating one field does not erase the others.

## 4. Submitting a form

- Handle submission with the form's `onSubmit` event.
- Call `event.preventDefault()` to stop the browser's default page reload.
- Read the latest values from state.
- Use HTML validation attributes such as `required`, `type="email"`, and `minLength` where appropriate.
- Clear the form only after a successful submission.

See `examples/controlled-form.jsx` for a complete example with name, email, message, submission feedback, and reset behavior.

## 5. Common mistakes

- Giving an input a `value` without an `onChange` handler makes it read-only.
- Using `value={undefined}` initially and a string later can switch an input between uncontrolled and controlled modes. Initialize text fields with an empty string.
- Forgetting the `name` attribute breaks generic multi-field change handlers.
- Mutating the state object directly instead of creating a new object.
- Forgetting `event.preventDefault()` when handling submission in React.
- Using a button without `type="button"` inside a form when it should not submit the form.

## 6. Practice tasks

1. Add a phone number field with an appropriate input type.
2. Add a select field for a course and store its value in state.
3. Show a live character count for the message field.
4. Disable the submit button until the required fields are filled.
5. Add a checkbox for terms and conditions and require it before submission.

## 7. Interview questions

**Q1. What is a controlled component in React?**  
An input whose value is controlled by React state. Its value comes from state and changes are handled with an event such as `onChange`.

**Q2. What is the difference between controlled and uncontrolled components?**  
Controlled inputs use React state as the source of truth. Uncontrolled inputs keep their value in the DOM, and React reads it when needed.

**Q3. Why do we use `event.preventDefault()` in form submission?**  
It prevents the browser's default form submission behavior, which normally reloads or navigates the page.

**Q4. Why should we use the spread operator when updating form state?**  
It copies the other fields from the previous state so that only the changed field is updated.

**Q5. Why should a controlled text input start with an empty string?**  
It keeps the input controlled from the first render and avoids switching between controlled and uncontrolled modes.

## Quick Revision

- Controlled input = `value` + `onChange`.
- Keep related form values in state.
- Use the input's `name` to identify which field changed.
- Handle submission on the form and prevent the default reload.
- Use built-in HTML validation before adding custom validation.
