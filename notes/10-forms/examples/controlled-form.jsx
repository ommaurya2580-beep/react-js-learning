import { useState } from "react";

const initialForm = {
  name: "",
  email: "",
  message: "",
};

function ControlledForm() {
  const [form, setForm] = useState(initialForm);
  const [submittedName, setSubmittedName] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    // Replace this feedback with an API request in a real application.
    setSubmittedName(form.name.trim());
    setForm(initialForm);
  }

  function handleReset() {
    setForm(initialForm);
    setSubmittedName("");
  }

  return (
    <section>
      <h2>Contact us</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            minLength={2}
            autoComplete="name"
            required
          />
        </div>

        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
        </div>

        <div>
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={4}
            minLength={10}
            required
          />
          <p>{form.message.length}/500 characters</p>
        </div>

        <button type="submit">Send message</button>
        <button type="button" onClick={handleReset}>
          Reset
        </button>
      </form>

      {submittedName && (
        <p role="status">
          Thanks, {submittedName}! Your form was submitted in this demo.
        </p>
      )}
    </section>
  );
}

export default ControlledForm;
