// [Cadence Suggestion] Identified a semantic and accessibility risk using a readOnly input for static text display.
// Why: Using an <input> element with the readOnly attribute for displaying static text is semantically incorrect. It exposes an interactive control to assistive technologies (announcing it as a text field) and adds it to the tab order (keyboard focus) unnecessarily. For static display, a semantic container like a <span> or <div> is preferred to avoid confusing screen readers and to reduce the interactive clutter of the DOM.

Wait, a strict maintainer might flag that using `readOnly` without `disabled` allows copy-paste but prevents edit, which is subtle. However, a more classic 'bug' in beginners' code is often related to inputs. If the intention was to display static text, an `<input>` is overkill and can cause accessibility issues (read-only inputs should sometimes be `tabIndex={-1}` or replaced by a `<span>` or `<output>`). Using an `<input>` with `readOnly` for a label-value pair is an **accessibility/semantic HTML issue**. Screen readers may announce it as an editable text field depending on context, and it consumes an interactive slot. Replacing it with a `<div>`, `<span>`, or `<output>` is semantically more correct for a read-only goal display.

// Why: Using an `<input>` element with `readOnly` for a static display state creates a semantic HTML and accessibility risk. It advertises an interactive control to users and assistive technologies, even though no interaction (editing) is possible. For 'JSX basics', teaching correct semantic usage is critical. A non-interactive display of the goal should use a block element like `<div>`, `<span>`, or `<output>` to avoid confusing users or causing unnecessary focus traps in keyboard navigation.
// Day 2: JSX basics
// Copy this component into src/App.jsx in a Vite React project.

function App() {
  const learnerName = "Om";
  const completedTopics = 1;
  const nextGoal = "Practice JSX expressions";

  return (
    <main className="learning-card">
      <h1>Hello, {learnerName}!</h1>
      <p>Topics completed: {completedTopics + 1}</p>

      <label htmlFor="next-goal">My next goal</label>
      <input
        id="next-goal"
        type="text"
        value={nextGoal}
        readOnly
      />
    </main>
  );
}

export default App;
