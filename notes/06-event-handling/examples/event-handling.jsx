// Day 6: React event handling examples
// Place this component in src/App.jsx in a React project.

import { useState } from "react";

function EventHandlingDemo() {
  const [message, setMessage] = useState("Waiting for an action...");
  const [name, setName] = useState("");

  function handleClick() {
    setMessage("Button clicked!");
  }

  function handleSubmit(event) {
    event.preventDefault();
    setMessage(name.trim() ? `Hello, ${name}!` : "Please enter your name.");
  }

  return (
    <main>
      <h1>Event Handling</h1>

      <button onClick={handleClick}>Click me</button>

      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Your name</label>
        <input
          id="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter your name"
        />
        <button type="submit">Submit</button>
      </form>

      <p role="status">{message}</p>
    </main>
  );
}

export default EventHandlingDemo;
